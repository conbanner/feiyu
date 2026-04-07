(function (window, mars3d) {
    //全局中间变量
    let measure;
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
            let that = this
            $("#btn_measure_length").click(function () {
                that.measureLength()
            })
            $("#btn_measure_length_td").click(function () {
                that.measureSurfaceLength()
            })
            $("#btn_measure_area").click(function () {
                that.measureArea()
            })
            $("#btn_measure_area_td").click(function () {
                that.measureSurfaceeArea()
            })
            $("#btn_measure_angle").click(function () {
                that.measureAngle()
            })
            $("#btn_measure_height").click(function () {
                that.measureHeight()
            })
            $("#btn_measure_supHeight").click(function () {
                that.measureTriangleHeight()
            })
            $("#btn_measure_point").click(function () {
                that.measurePoint()
            })
            $("#btn_measure_clear").click(function () {
                that.removeAll()
            })
            
        }
        //激活插件
        activate() {
            measure = new mars3d.thing.Measure({
                label: {
                    color: "#ffffff",
                    font_family: "楷体",
                    font_size: 20,
                    background: false
                }
            })
            this.map.addThing(measure)
        }
        //释放插件
        disable() {
            this.removeAll()
        }
        //坐标测量
        measurePoint() {
            measure.point()
          }
        // 三角测量
 measureTriangleHeight() {
    measure.heightTriangle()
  }
        // 空间距离
        measureLength() {
            measure.distance({
                showAddText: true,
                label: {
                    // 自定义显示label的graphic类型
                    type: "div",
                    updateText: function (text, graphic) {
                        // updateText是必须，用于动态更新 text
                        graphic.html = `<div class="marsGreenGradientPnl" >${text}</div>`
                    },
                    // 下面是graphic对应类型本身的参数
                    html: `<div class="marsGreenGradientPnl" ></div>`,
                    horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
                    verticalOrigin: Cesium.VerticalOrigin.BOTTOM
                },
                style: {
                    color: '#ffff00',
                    width: 3,
                    clampToGround: false //是否贴地
                }
            })
        }
        //贴地距离
        measureSurfaceLength() {
            measure.distanceSurface({
              showAddText: true,
              label: {
                // 自定义显示label的graphic类型
                type: "div",
                updateText: function (text, graphic) {
                  // updateText是必须，用于动态更新 text
                  graphic.html = `<div class="marsGreenGradientPnl" >${text}</div>`
                },
                // 下面是graphic对应类型本身的参数
                html: `<div class="marsGreenGradientPnl" ></div>`,
                horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM
              },
              exact: false, // 是否进行精确计算， 传false时是否快速概略计算方式，该方式计算精度较低，但计算速度快，仅能计算在当前视域内坐标的高度
              unit: 'm', //支持传入指定计量单位
              style: {
                color: '#ffff00',
                width: 3,
                clampToGround: true //是否贴地
              }
            })
          }
          //高度差
          measureHeight() {
            measure.height()
          }
        //水平面积
        measureArea() {
            measure.area({
              style: {
                color: '#00fff2',
                opacity: 0.4,
                outline: true,
                outlineColor: '#fafa5a',
                outlineWidth: 1,
                clampToGround: false //贴地
              }
            })
          }
          //贴地面积
          measureSurfaceeArea() {
            measure.areaSurface({
              style: {
                color: "#ffff00"
              },
              splitNum: 10, // step插值分割的个数
              exact: false // 是否进行精确计算， 传false时是否快速概略计算方式，该方式计算精度较低，但计算速度快，仅能计算在当前视域内坐标的高度
            })
          }
          //角度
          measureAngle() {
            measure.angle()
          }
        removeAll() {
            measure.clear()
        }
    }
    mars3d.widget.bindClass(MyWidget);

    //每个widet之间都是直接引入到index.html中，会存在彼此命名冲突，所以闭包处理下。
})(window, mars3d);