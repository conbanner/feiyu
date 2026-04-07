(function (window, mars3d) {
    //全局中间变量
    let routeLayer // 矢量数据图层
    let gaodeRoute // 高德 路径规划
    let startGraphic, endGraphic
    var eventTarget = new mars3d.BaseClass()
    //创建widget类，需要继承BaseWidget
    class MyWidget extends mars3d.widget.BaseWidget {
        //外部资源配置
        get resources() {
            return ["view.css"];
        }
        //弹窗配置
        get view() {
            return {
                type: "divwindow",
                url: "view.html",
                windowOptions: {
                    width: 408,
                    height: 580
                },
            };
        }
        //每个窗口创建完成后调用
        winCreateOK(opt, result) {
            var that = this
            let start, end;
            let selectWay;
            $("#queryType").change(function () {
                selectWay = Number($("#queryType").val())
                if (start && end) {
                    that.btnAnalyse(selectWay)
                }
            })

            $("#startPoint").click(function () {
                selectWay = Number($("#queryType").val()) //GaodeRouteType枚举类型
                that.startPoint(selectWay).then(function (res) {
                    start = res
                    $("#startIpt").val(start)
                })
            })

            $("#endPoint").click(function () {
                selectWay = Number($("#queryType").val())
                that.endPoint(selectWay).then(function (res) {
                    end = res
                    $("#endIpt").val(end)
                })
            })

            //开始分析
            $("#FX").click(function () {
                selectWay = Number($("#queryType").val())
                that.btnAnalyse(selectWay)
            })

            $("#clear").click(function () {
                $("#startIpt").val("")
                $("#endIpt").val("")

                $(".result").hide()

                that.removeAll()
                start = ""
                end = ""
            })
            eventTarget.on("analyse", function (event) {
                $(".result").show()
                $("#useTime").html(event.allTime)
                $("#allDiatance").html(event.allDistance)
                $("#dh").html(event.dhHtml)
              })
        }
        //激活插件
        activate() {
            routeLayer = new mars3d.layer.GraphicLayer()
            console.log(this.map,'map')
            this.map.addLayer(routeLayer)
            gaodeRoute = new mars3d.query.GaodeRoute({key:[
                "3ac9e46e356af2f1fe63f6d2bceceb27",//2020-6-18
                "54922899db479802842b9b9d0d868e41",
                "d0ebdd34c1b71c62c3afde19c38cd9f6",
                "0369b7ffc16ab708b43ddd788831b418"
            ]})
        }
        //释放插件
        disable() {
            this.removeAll()
            this.map.removeLayer(routeLayer);
        }
        //开始分析
        btnAnalyse(type) {
            if (!startGraphic || !endGraphic) {
               
                window.toastr.error('请设置起点和终点');
                return
            }
            this.queryRoute(type)
        }
        //清楚按钮
        removeAll() {
            if (startGraphic) {
                startGraphic.remove()
                startGraphic = null
            }
            if (endGraphic) {
                endGraphic.remove()
                endGraphic = null
            }

            routeLayer.clear()
        }
        //起点
        startPoint(type) {
            let that = this
            if (startGraphic) {
                startGraphic.remove()
                startGraphic = null
            }

            return this.map.graphicLayer
                .startDraw({
                    type: "billboard",
                    style: {
                        image: "img/lujin/start.svg",
                        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
                        verticalOrigin: Cesium.VerticalOrigin.BOTTOM
                    }
                })
                .then((graphic) => {
                    startGraphic = graphic
                    var point = graphic.point
                    point.format()
                    // 触发自定义事件，改变输入框的值
                    that.queryRoute(type)

                    return point.lng + "," + point.lat
                })
        }
        //终点
        endPoint(type) {
            let that = this
            if (endGraphic) {
                endGraphic.remove()
                endGraphic = null
            }

            return this.map.graphicLayer
                .startDraw({
                    type: "billboard",
                    style: {
                        image: "img/lujin/end.svg",
                        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
                        verticalOrigin: Cesium.VerticalOrigin.BOTTOM
                    }
                })
                .then((graphic) => {
                    endGraphic = graphic
                    var point = graphic.point
                    point.format()
                    that.queryRoute(type)

                    return point.lng + "," + point.lat
                })
        }
        //路径分析
        queryRoute(type) {
            if (!startGraphic || !endGraphic) {
                return
            }

            routeLayer.clear()
            haoutil.loading.show();

            gaodeRoute.query({
                type: Number(type),
                points: [startGraphic.coordinate, endGraphic.coordinate],
                success: function (data) {
                    haoutil.loading.close();
                    var firstItem = data.paths[0]
                    var points = firstItem.points
                    if (!points || points.length < 1) {
                        return
                    }

                    var time = mars3d.Util.formatTime(firstItem.allDuration)
                    var distance = mars3d.MeasureUtil.formatDistance(firstItem.allDistance)
                    var html = "<div>总距离：" + distance + "<br/>所需时间：" + time + "</div>"

                    var graphic = new mars3d.graphic.PolylineEntity({
                        positions: points,
                        style: {
                            clampToGround: true,
                            material: Cesium.Color.AQUA.withAlpha(0.8),
                            width: 5
                        },
                        attr: firstItem,
                        popup: html
                    })
                    routeLayer.addGraphic(graphic)

                    var allTime = mars3d.Util.formatTime(firstItem.allDuration)
                    var allDistance = mars3d.MeasureUtil.formatDistance(firstItem.allDistance)
                    var dhHtml = ""
                    for (var i = 0; i < firstItem.steps.length; i++) {
                        var item = firstItem.steps[i]
                        dhHtml += item.instruction + "；"
                    }

                    eventTarget.fire("analyse", { allTime, allDistance, dhHtml })
                },
                error: function (msg) {
                    haoutil.loading.close();
                    window.toastr.error(msg);
                }
            })
        }
    }
    mars3d.widget.bindClass(MyWidget);

    //每个widet之间都是直接引入到index.html中，会存在彼此命名冲突，所以闭包处理下。
})(window, mars3d);


