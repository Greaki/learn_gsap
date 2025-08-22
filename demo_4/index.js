window.onload = () => {
    gsap.registerPlugin(ScrollTrigger);

    const boxContainer = document.querySelector('.box-container')
    const boxItems = gsap.utils.toArray('.box-container .box')
    if (!boxContainer) return
    gsap.to(boxItems, {
        xPercent: -100 * (boxItems.length - 1),
        ease: 'none',
        scrollTrigger: {
            trigger: boxContainer,
            pin: true, // 将 boxContainer 固定在视口中，直到动画结束。
            start: 'top top', //  定义动画开始的滚动位置，当 boxContainer 的顶部与视口顶部对齐时开始。
            scrub: 1, // 使动画与滚动同步，值为 1 表示动画的平滑度。
            markers: true, // 显示滚动触发器的标记，方便调试。
            // 定义动画结束的滚动位置，计算方式是 boxContainer 的宽度减去视口的宽度。这段代码的目的是在用户滚动页面时，创建一个水平滚动的动画效果，使得 boxItems 元素在 boxContainer 内水平移动。
            end: `+=${boxContainer.offsetWidth || 0 - innerWidth}`,
        },
    })
}