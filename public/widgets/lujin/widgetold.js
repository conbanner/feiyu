/* 2017-11-29 09:19:59 | 修改 木遥（QQ：346819890） */
//模块：
mars3d.widget.bindClass(mars3d.widget.BaseWidget.extend({
    options: {
        resources: ['view.css',
        "../lib/cesiumjs/plugins/class/GaodeRoute.js" //百度poi查询
        ],
        //弹窗
        view: {
            type: "divwindow",
            url: "view.html",
            windowOptions: {
                width: 408,
                height: 580
            }
        },
    },
    //每个窗口创建完成后调用
    winCreateOK: function (opt, result) {
        var that = this
        $("#startPoint").click(function () {
            that.cratePoint(that.path + "img/start.svg", "start");
        });
        $("#endPoint").click(function () {
            that.cratePoint(that.path + "img/end.svg", "end");
        });
        $("#FX").click(function(){
            that.queryRoute()
        });
        $("#clear").click(function(){
            that.clear()
        });
        
    },
    startMarker:null,
    endMarker:null,
    startPoint:null,
    endPoint:null,
    line:null,
    //激活插件
    activate: function () {
        this.gaodeRoutes = new GaodeRoute();
    },
    //释放插件
    disable: function () {
        this.clear()
    },
    cratePoint: function (url, type) {
        let that = this
        this.viewer.mars.draw.startDraw({
            type: "billboard",
            style: {
                image: url
            },
            success: function (entity) {
                var cartesian = entity.position.getValue();
                var cartographic = Cesium.Cartographic.fromCartesian(cartesian);
                var jd = Number(Cesium.Math.toDegrees(cartographic.longitude).toFixed(6));
                var wd = Number(Cesium.Math.toDegrees(cartographic.latitude).toFixed(6));
                console.log(jd,wd)
                if (type == "start") {
                    that.startPoint = [jd, wd];
                    $("#startIpt").val(jd + "," + wd);
                    if (that.startMarker) {
                        that.viewer.mars.draw.deleteEntity(entity);
                        that.startMarker.position = cartesian;
                    } else {
                        that.startMarker = entity;
                    }
                } else {
                    that.endPoint = [jd, wd];
                    $("#endIpt").val(jd + "," + wd);
                    if (that.endMarker) {
                        that.viewer.mars.draw.deleteEntity(entity);
                        that.endMarker.position = cartesian;
                    } else {
                        that.endMarker = entity;
                    }
                }

                that. queryRoute()
            }
        });
    },


    addLine: function(arg) {
        var that = this
        var lnglats = arg.points;
        if (!lnglats || lnglats.length < 1) return;
        console.log(lnglats)
        var positions = mars3d.pointconvert.lonlats2cartesians(lnglats);
        
        var time = haoutil.str.formatTime(arg.allDuration);
        var distance = haoutil.str.formatLength(arg.allDistance);
        var html = '<div>总距离：' + distance + '<br/>所需时间：' + time + '</div>';

        return that.viewer.entities.add({
            polyline: {
                positions: positions,
                clampToGround: true,
                material: Cesium.Color.AQUA.withAlpha(0.8),
                width: 5
            },
            popup: html
        });
    },
    queryRoute() {
        var that = this
        if (!that.startPoint || !that.endPoint) {
            haoutil.msg("请设置起点和终点");
            return;
        }

        haoutil.loading.show();

        if (that.line) {
            that.viewer.entities.remove(that.line);
            that.line = null;
        }
        $(".lujins").hide();

        var type = Number($("#queryType").val());//GaodeRouteType枚举类型
        that.gaodeRoutes.query({
            type: type,
            points: [that.startPoint, that.endPoint],
            success: function (data) {
                haoutil.loading.close();

                that.line = that.addLine(data.paths[0]);
                that.showResult(data);
            },
            error: function (msg) {
                haoutil.loading.close();

                window.toastr.error(msg);
            }
        });
    },
    showResult:function(data) {
        $(".lujins").show();

        var allTime = haoutil.str.formatTime(data.paths[0].allDuration);
        var allDistance = haoutil.str.formatLength(data.paths[0].allDistance);

        var dhHtml = "";
        for (var i = 0; i < data.paths[0].steps.length; i++) {
            var item = data.paths[0].steps[i];
            dhHtml += item.instruction + "；";
        }
        $("#useTimes").html(allTime);

        $("#allDiatances").html(allDistance);
        $("#dhs").html(dhHtml);
    },
    clear: function () {
        if (this.startMarker) {
            this.viewer.mars.draw.deleteEntity(this.startMarker);
            this.startMarker = null;
        }
        if (this.endPoint) {
            this.endPoint = null;
        }
        if (this.startPoint) {
            this.startPoint = null;
        }
        $("#startIpt").val("");
        if (this.endMarker) {
            this.viewer.mars.draw.deleteEntity(this.endMarker);
            this.endMarker = null;
        }
        $("#endIpt").val("");

        if (this.line) {
            this.viewer.entities.remove(this.line);
            this.line = null;
        }
        $(".lujins").hide();
    }
}));
