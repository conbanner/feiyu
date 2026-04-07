<template>
  <div class="marsfa">
    <Mars3d @onMapload="onMapload" ref="mars3d"></Mars3d>
  </div>
</template>

<script>
var mapsdx
import Mars3d from '@/components/mars-map/index.vue'
export default {
  components: { Mars3d },
  data() {
    return {}
  },
  methods: {
    onMapload(map) {
      mapsdx = map
      let opt = {
        name: '态势分析',
        icon: 'fa fa-object-group',
        uri: 'widgets/denggaoxian/widget.js',
      }
      mars3d.widget.activate(opt)
    },
  },
  destroyed() {
    layer.closeAll()
  },
}
</script>

<style scoped lang='less'>
.marsfa {
  height: calc(100vh - 64px);
}
</style>