<template>
 <div class="marquee-wrap">
  <div class="scroll">
   <div class="marquee was">{{text}}</div>
   <div class="copy was"></div>
  </div>
  <div class="getWidth was">{{text}}</div>
 </div>
</template>

<script>
export default {
 name: 'marquee',
 props: ['val'],
 data () {
  return {
   timer: null,
   text: ''
  }
 },
 created () {
  // let timer = setTimeout(() => {
  //  this.move()
  //  clearTimeout(timer)
  // }, 1000)
 },
 watch:{
  'val':{
    immediate:true,
    deep:true,
    handler(a,b){
      if(a){
        for (let item of a) {
          this.text += item
        }
        let timer = setTimeout(() => {
        this.move()
        clearTimeout(timer)
        }, 1000)
      }
    }
  }
 },
 mounted () {
  // console.log(this.val,'wwwww')
  // for (let item of this.val) {
  //  this.text += ' ' + item
  // }
 },
 methods: {
  move () {
   let maxWidth = document.querySelector('.marquee-wrap').clientWidth
   let width = document.querySelector('.getWidth').scrollWidth
   if (width <= maxWidth) return
   let scroll = document.querySelector('.scroll')
   let copy = document.querySelector('.copy')
   copy.innerText = this.text
   let distance = 0 
   this.timer = setInterval(() => {
    distance -= 1
    if (-distance >= width) {
     distance = 14
    }
    scroll.style.transform = 'translateX(' + distance + 'px)'
   }, 50)
  }
 },
 beforeDestroy () {
  clearInterval(this.timer)
 }
}
</script>

<style scoped>
 .marquee-wrap {
  width: 100%;
  height: 30px;
  overflow: hidden;
  position: relative;
 }
 .marquee{
  height: 30px;
  margin-right: 16px;
 }
 .was {
  height: 30px;
  word-break:keep-all;
  white-space: nowrap;
  font-size: 14px;
  /* font-family: "微软雅黑 Light"; */
 }
 .scroll {
  height: 30px;
  display: flex;
 }
 .getWidth {
  word-break:keep-all;
  white-space:nowrap;
  position: absolute;
  opacity: 0;
  top: 0;
 }
</style>