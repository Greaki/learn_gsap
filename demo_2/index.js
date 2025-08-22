window.onload = () => {
    // 注册插件
    gsap.registerPlugin(MotionPathPlugin)

    // 如何注册一个全局的动效
    gsap.registerEffect({
        name: "waveMove",
        effect: (targets, config) => {
            return gsap.to(targets, {
                duration: config.duration,
                motionPath: {
                    path: [
                        { x: 0, y: 0 },      // 起始位置
                        { x: 50, y: -30 },  // 波峰1
                        { x: 100, y: 0 },    // 回到中间
                        { x: 150, y: 30 },   // 波谷1
                        { x: 200, y: 0 },    // 回到水平线

                        { x: 250, y: -30 },  // 波峰1
                        { x: 300, y: 0 },    // 回到中间
                        { x: 350, y: 30 },   // 波谷1
                        { x: 400, y: 0 },    // 回到水平线

                        { x: 450, y: -30 },  // 波峰1
                        { x: 500, y: 0 },    // 回到中间
                        { x: 550, y: 30 },   // 波谷1
                        { x: 600, y: 0 },    // 回到水平线
                        
                    ],
                    curviness: 1.5        // 路径弯曲程度
                },
                ease: "power1.inOut",
                yoyo: true,
                repeat: -1, 
            });
        },
        defaults: { duration: 4 },
        extendTimeline: true, // 可以直接注册到时间线上
    });

    const tl = gsap.timeline();
    tl.waveMove(".box", { duration: 5 });
};
