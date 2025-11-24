// 创建外挂面板
var panel = document.createElement("div");
panel.style.position = "fixed";
panel.style.top = "20px";
panel.style.right = "20px";
panel.style.padding = "15px";
panel.style.background = "rgba(0,0,0,0.85)";
panel.style.color = "#fff";
panel.style.borderRadius = "10px";
panel.style.zIndex = "99999999";
panel.style.fontSize = "14px";
panel.style.width = "180px";
panel.style.boxShadow = "0 0 10px black";

// 标题
var title = document.createElement("h3");
title.innerText = "宏恩外挂";
title.style.marginTop = "0";
panel.appendChild(title);

// 快速创建按钮
function createBtn(text, onClick) {
    let btn = document.createElement("button");
    btn.innerText = text;
    btn.style.width = "100%";
    btn.style.marginBottom = "8px";
    btn.style.padding = "8px";
    btn.style.border = "none";
    btn.style.borderRadius = "6px";
    btn.style.cursor = "pointer";
    btn.onclick = onClick;
    panel.appendChild(btn);
}

// 功能按钮
createBtn("全屏震动", () => {
    setInterval(() => { document.body.style.transform = "translate(5px,5px)"; 
        setTimeout(() => document.body.style.transform = "translate(0,0)", 50);
    }, 100);
});

createBtn("删除广告", () => {
    let ads = document.querySelectorAll("iframe, .ad, [id*=ad], [class*=ad]");
    ads.forEach(e => e.remove());
    alert("广告已删除！");
});

// Dino 无敌
createBtn("Dino 无敌模式", () => {
    try {
        Runner.instance_.collision = () => {};
        alert("恐龙无敌开启成功！");
    } catch {
        alert("请打开 chrome://dino");
    }
});

// 关闭外挂 UI
createBtn("关闭外挂 UI", () => {
    panel.remove();
});

document.body.appendChild(panel);
