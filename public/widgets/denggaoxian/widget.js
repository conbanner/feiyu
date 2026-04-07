"use script" //开发环境建议开启严格模式
;
(function(window, mars3d) {
  var table = []
  var contourLine
  var eventTarget = new mars3d.BaseClass()
    //创建widget类，需要继承BaseWidget
  class MyWidget extends mars3d.widget.BaseWidget {
    //外部资源配置
    get resources() {
        return ["view.css"]
      }
      //弹窗配置
    get view() {
      return {
        type: "window",
        url: "view.html",
        windowOptions: {
          // noTitle: true,
          // closeBtn: 0,
          width: 400,
          height: 500
        },
        css: {
          background: '#eee'
        }
      }
    }

    //初始化[仅执行1次]
    create() {
      this.addContourLine()
        //演示，监听事件
        // mars3d.widget.on("checkLayer", (event) => {
        //   if (!this.isActivate || !this.viewWindow) {
        //     return;
        //   }
        //   var layer = event.layer;
        //   this.viewWindow.updateNode(layer);
        // });
    }
    //每个窗口创建完成后调用
    winCreateOK(opt, result) {
      this.viewWindow = result
      var that = this

    }
    //打开激活
    activate() {

    }
    //关闭释放
    disable() {
      contourLine.clear()
      contourLine.shadingType = 'none'
      this.viewWindow = null
    }
    addContourLine() {
      contourLine = new mars3d.thing.ContourLine({
        spacing: 100,
        width: 1.5,
        color: "#00e600",
        minHeight: -414.0,
        maxHeight: 8777.0,
        shadingAlpha: 0.6, /// 地表渲染的透明度
        colorScheme: {
          // 地表渲染的配色方案
          elevation: {
            step: [0.0, 0.045, 0.1, 0.15, 0.37, 0.54, 1.0],
            color: ["#000000", "#2747E0", "#D33B7D", "#D33038", "#FF9742", "#FF9742", "#ffd700"]
          },
          slope: {
            step: [0.0, 0.1, 0.2, 0.3,0.4, 0.45,1.0],
            color: ["#000000", "#287404","#4BE507", "#02EFFE", "#E49705", "#FF5230","#FD0101"]
          },
          // slope: {
          //   step: [0.0, 0.29, 0.5, Math.sqrt(2) / 2, 0.87, 0.91, 1.0],
          //   color: ["#000000", "#3D9140", "#F0E68C", "#FFA07A", "#FF9742", "#FF9742", "#ffd700"]
          // },
          aspect: {
            step: [0.0, 0.2, 0.4, 0.6, 0.8, 0.9, 1.0],
            color: ["#000000", "#2747E0", "#D33B7D", "#D33038", "#FF9742", "#FF9742", "#ffd700"]
          }
        }
      })
      this.map.addThing(contourLine)
    }
    // 添加矩形
    btnDrawExtent() {
      let that = this
      that.map.graphicLayer.startDraw({
        type: "rectangle",
        style: {
          color: "#007be6",
          opacity: 0.8,
          outline: false
        },
        success: function(graphic) {
          // 绘制成功后回调
          var positions = graphic.getOutlinePositions(false)
          that.map.graphicLayer.clear()

          console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标
          console.log(contourLine)
          positions = mars3d.PointUtil.setPositionsHeight(positions, 0)
          var areaItem = contourLine.addArea(positions)
          that.addTableItem(areaItem)
        }
      })
    }

    // 添加多边形
    btnDraw() {
      let that = this
      that.map.graphicLayer.startDraw({
        type: "polygon",
        style: {
          color: "#007be6",
          opacity: 0.5,
          outline: false
        },
        success: function(graphic) {
          // 绘制成功后回调
          var positions = graphic.positionsShow
          that.map.graphicLayer.clear()

          console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标
          
          positions = mars3d.PointUtil.setPositionsHeight(positions, 0)
          
          var areaItem = contourLine.addArea(positions)
          that.addTableItem(areaItem)
        }
      })
    }

    // 清除
    clearAll() {
      contourLine.clear()
      table = []
    }

    // 滑动条控制
    changeWidth(val) {
      if (val) {
        contourLine.width = val
      }
    }

    changeSpacing(val) {
      if (val) {
        contourLine.spacing = val
      }
    }

    // 改变颜色
    changeColor(val) {
      contourLine.color = Cesium.Color.fromCssColorString(val)
    }

    // 等高线控制
    showDengGX(val) {
      contourLine.contourShow = val
    }

    // 状态控制
    chkClippingPlanes(val) {
      contourLine.showElseArea = val
    }

    // 阴影控制
    changeShadingType(val) {
      contourLine.shadingType = val
    }


    // 区域表格添加一行记录
    addTableItem(item) {
      table.push({ key: item.id, name: "区域" + item.id })
      var tableItem = { key: item.id, table: table }
      eventTabel.fire("tableObject", { tableItem })
    }
    changeTable(data) {
      table = data
    }

    // 表格操作
    flyToGraphic(item) {
      var graphic = contourLine.getAreaById(item)
      this.map.flyToPositions(graphic.positions)
    }

    deletedGraphic(item) {
      var graphic = contourLine.getAreaById(item)
      contourLine.removeArea(graphic)
    }

    showHideArea(id, selected) {
      if (selected) {
        contourLine.showArea(id)
      } else {
        contourLine.hideArea(id)
      }
    }

  }

  //注册到widget管理器中。
  mars3d.widget.bindClass(MyWidget)

  //每个widet之间都是直接引入到index.html中，会存在彼此命名冲突，所以闭包处理下。
})(window, mars3d)