window.onload = () => {
    // 注册 ScrollTrigger 插件
    gsap.registerPlugin(ScrollTrigger);
    
    const box = document.querySelector('.box');
    const hugeText = document.querySelector('.huge-text');
    
    // 创建时间轴
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".scroll-container",
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true,
            anticipatePin: true
        }
    });
    
    // 添加翻转动画到时间轴
    tl.to(hugeText, {
        rotationX: 180,
        duration: 1,
        ease: "power2.inOut"
    });
    
    // 当动画完成后，取消固定并允许继续滚动
    ScrollTrigger.create({
        trigger: ".scroll-container",
        start: "top top",
        end: () => "+=" + (window.innerHeight * 1.5),
        onLeave: () => {
            // 动画完成后取消固定
            ScrollTrigger.refresh();
        }
    });
};