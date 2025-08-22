window.onload = () => {
    // 注册 ScrollTrigger 插件
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.to(".huge-text", {
        ease: 'none',
        rotationX: 180,
        scrollTrigger: {
            trigger: ".scroll-container",
            pin: true, // 将 ".scroll-container" 固定在视口中，直到动画结束。
            start: 'top top', //  定义动画开始的滚动位置，当 boxContainer 的顶部与视口顶部对齐时开始。
            scrub: 1, // 使动画与滚动同步，值为 1 表示动画的平滑度。
            markers: true, // 显示滚动触发器的标记，方便调试。
            // 表示 end 在什么位置时，动画结束，如果不写这个配置，则默认是trigger离开viewport，我们这里测试.scroll-container的顶部滚动到视口顶部以下 150% 视口高度的位置时
            end: '150%'
        },
    })
};