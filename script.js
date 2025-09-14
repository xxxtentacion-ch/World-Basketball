// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initNavigation();
    initScrollEffects();
    initNewsCards();
    initTeamCards();
    initPlayerCards();
    initStatsCards();
    initAnimations();
});

// 导航功能
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 移动端菜单切换
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // 导航链接点击事件
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有活动状态
            navLinks.forEach(l => l.classList.remove('active'));
            // 添加当前链接的活动状态
            this.classList.add('active');
            
            // 关闭移动端菜单
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
            
            // 平滑滚动到目标区域
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 滚动时更新导航栏活动状态
    window.addEventListener('scroll', updateActiveNavLink);
}

// 更新活动导航链接
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// 滚动效果
function initScrollEffects() {
    // 导航栏背景透明度变化
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(30, 60, 114, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
            header.style.backdropFilter = 'none';
        }
    });
}

// 新闻卡片功能
function initNewsCards() {
    const newsCards = document.querySelectorAll('.news-card');
    
    newsCards.forEach(card => {
        // 鼠标悬停效果
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // 点击事件
        card.addEventListener('click', function() {
            // 添加点击动画
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            }, 150);
            
            // 模拟新闻详情页面跳转
            showNewsModal(this);
        });
    });
}

// 显示新闻模态框
function showNewsModal(card) {
    const title = card.querySelector('h3').textContent;
    const content = card.querySelector('p').textContent;
    const category = card.querySelector('.news-category').textContent;
    const date = card.querySelector('.news-date').textContent;
    
    // 创建模态框
    const modal = document.createElement('div');
    modal.className = 'news-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${title}</h2>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="news-meta">
                        <span class="category">${category}</span>
                        <span class="date">${date}</span>
                    </div>
                    <p>${content}</p>
                    <p>这里是新闻的详细内容。篮球运动作为世界上最受欢迎的运动之一，吸引了无数球迷的关注。无论是NBA、CBA还是其他联赛，每一场比赛都充满了激情和悬念。</p>
                    <p>球员们的精彩表现、教练的战术安排、球队的团队合作，都让这项运动充满了魅力。让我们一起关注篮球，享受这项运动带来的快乐！</p>
                </div>
            </div>
        </div>
    `;
    
    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
        .news-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }
        .modal-content {
            background: white;
            border-radius: 15px;
            max-width: 600px;
            width: 100%;
            max-height: 80vh;
            overflow-y: auto;
            animation: slideUp 0.3s ease;
        }
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px;
            border-bottom: 1px solid #eee;
        }
        .modal-header h2 {
            margin: 0;
            color: #2c3e50;
        }
        .close-btn {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #999;
        }
        .modal-body {
            padding: 20px;
        }
        .news-meta {
            display: flex;
            gap: 15px;
            margin-bottom: 15px;
        }
        .category {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 5px 10px;
            border-radius: 15px;
            font-size: 12px;
            font-weight: bold;
        }
        .date {
            color: #666;
            font-size: 14px;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // 关闭模态框
    const closeBtn = modal.querySelector('.close-btn');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', () => {
        modal.remove();
        style.remove();
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            modal.remove();
            style.remove();
        }
    });
    
    // ESC键关闭
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            modal.remove();
            style.remove();
            document.removeEventListener('keydown', escHandler);
        }
    });
}

// 球队卡片功能
function initTeamCards() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
        card.addEventListener('click', function() {
            const teamName = this.querySelector('h3').textContent;
            showTeamDetails(teamName);
        });
    });
}

// 显示球队详情
function showTeamDetails(teamName) {
    const teamData = {
        '洛杉矶湖人': {
            conference: '西部联盟',
            division: '太平洋赛区',
            founded: '1947',
            championships: '17',
            coach: '达尔文·哈姆',
            arena: 'Crypto.com Arena'
        },
        '波士顿凯尔特人': {
            conference: '东部联盟',
            division: '大西洋赛区',
            founded: '1946',
            championships: '17',
            coach: '乔·马祖拉',
            arena: 'TD Garden'
        },
        '金州勇士': {
            conference: '西部联盟',
            division: '太平洋赛区',
            founded: '1946',
            championships: '7',
            coach: '史蒂夫·科尔',
            arena: 'Chase Center'
        },
        '迈阿密热火': {
            conference: '东部联盟',
            division: '东南赛区',
            founded: '1988',
            championships: '3',
            coach: '埃里克·斯波尔斯特拉',
            arena: 'FTX Arena'
        }
    };
    
    const team = teamData[teamName];
    if (!team) return;
    
    // 创建详情模态框
    const modal = document.createElement('div');
    modal.className = 'team-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${teamName} 球队信息</h2>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="team-info">
                        <div class="info-item">
                            <span class="label">联盟:</span>
                            <span class="value">${team.conference}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">赛区:</span>
                            <span class="value">${team.division}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">成立年份:</span>
                            <span class="value">${team.founded}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">总冠军:</span>
                            <span class="value">${team.championships}次</span>
                        </div>
                        <div class="info-item">
                            <span class="label">主教练:</span>
                            <span class="value">${team.coach}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">主场:</span>
                            <span class="value">${team.arena}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
        .team-modal .team-info {
            display: grid;
            gap: 15px;
        }
        .team-modal .info-item {
            display: flex;
            justify-content: space-between;
            padding: 10px;
            background: #f8f9fa;
            border-radius: 8px;
        }
        .team-modal .label {
            font-weight: bold;
            color: #2c3e50;
        }
        .team-modal .value {
            color: #666;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // 关闭功能
    const closeBtn = modal.querySelector('.close-btn');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', () => {
        modal.remove();
        style.remove();
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            modal.remove();
            style.remove();
        }
    });
}

// 球员卡片功能
function initPlayerCards() {
    const playerCards = document.querySelectorAll('.player-card');
    
    playerCards.forEach(card => {
        card.addEventListener('click', function() {
            const playerName = this.querySelector('h3').textContent;
            showPlayerDetails(playerName);
        });
    });
}

// 显示球员详情
function showPlayerDetails(playerName) {
    const playerData = {
        '勒布朗·詹姆斯': {
            team: '洛杉矶湖人',
            position: '小前锋',
            height: '2.06米',
            weight: '113公斤',
            age: '39岁',
            experience: '21年',
            achievements: ['4次NBA总冠军', '4次FMVP', '4次MVP', '19次全明星']
        },
        '斯蒂芬·库里': {
            team: '金州勇士',
            position: '控球后卫',
            height: '1.91米',
            weight: '86公斤',
            age: '35岁',
            experience: '15年',
            achievements: ['4次NBA总冠军', '1次FMVP', '2次MVP', '9次全明星']
        },
        '凯文·杜兰特': {
            team: '菲尼克斯太阳',
            position: '小前锋',
            height: '2.08米',
            weight: '109公斤',
            age: '35岁',
            experience: '17年',
            achievements: ['2次NBA总冠军', '2次FMVP', '1次MVP', '13次全明星']
        }
    };
    
    const player = playerData[playerName];
    if (!player) return;
    
    const modal = document.createElement('div');
    modal.className = 'player-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${playerName} 球员信息</h2>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="player-info">
                        <div class="info-item">
                            <span class="label">球队:</span>
                            <span class="value">${player.team}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">位置:</span>
                            <span class="value">${player.position}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">身高:</span>
                            <span class="value">${player.height}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">体重:</span>
                            <span class="value">${player.weight}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">年龄:</span>
                            <span class="value">${player.age}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">经验:</span>
                            <span class="value">${player.experience}</span>
                        </div>
                        <div class="info-item achievements">
                            <span class="label">主要成就:</span>
                            <ul class="value">
                                ${player.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .player-modal .player-info {
            display: grid;
            gap: 15px;
        }
        .player-modal .info-item {
            display: flex;
            justify-content: space-between;
            padding: 10px;
            background: #f8f9fa;
            border-radius: 8px;
        }
        .player-modal .achievements {
            flex-direction: column;
            align-items: flex-start;
        }
        .player-modal .achievements ul {
            margin: 10px 0 0 0;
            padding-left: 20px;
        }
        .player-modal .achievements li {
            margin-bottom: 5px;
        }
        .player-modal .label {
            font-weight: bold;
            color: #2c3e50;
        }
        .player-modal .value {
            color: #666;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    const closeBtn = modal.querySelector('.close-btn');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', () => {
        modal.remove();
        style.remove();
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            modal.remove();
            style.remove();
        }
    });
}

// 数据统计卡片功能
function initStatsCards() {
    const statCards = document.querySelectorAll('.stat-card');
    
    statCards.forEach(card => {
        card.addEventListener('click', function() {
            const statType = this.querySelector('h3').textContent;
            showStatsDetails(statType);
        });
    });
}

// 显示统计数据详情
function showStatsDetails(statType) {
    const statsData = {
        '得分王': {
            players: [
                { name: '卢卡·东契奇', value: '32.4 PPG', team: '达拉斯独行侠' },
                { name: '乔尔·恩比德', value: '31.1 PPG', team: '费城76人' },
                { name: '达米安·利拉德', value: '30.2 PPG', team: '密尔沃基雄鹿' }
            ]
        },
        '篮板王': {
            players: [
                { name: '鲁迪·戈贝尔', value: '13.1 RPG', team: '明尼苏达森林狼' },
                { name: '尼古拉·约基奇', value: '12.4 RPG', team: '丹佛掘金' },
                { name: '多曼塔斯·萨博尼斯', value: '12.2 RPG', team: '萨克拉门托国王' }
            ]
        },
        '助攻王': {
            players: [
                { name: '特雷·杨', value: '10.2 APG', team: '亚特兰大老鹰' },
                { name: '泰瑞斯·哈利伯顿', value: '9.8 APG', team: '印第安纳步行者' },
                { name: '卢卡·东契奇', value: '9.1 APG', team: '达拉斯独行侠' }
            ]
        },
        '抢断王': {
            players: [
                { name: 'OG·阿奴诺比', value: '1.9 SPG', team: '纽约尼克斯' },
                { name: '亚历克斯·卡鲁索', value: '1.7 SPG', team: '芝加哥公牛' },
                { name: '马库斯·斯马特', value: '1.6 SPG', team: '孟菲斯灰熊' }
            ]
        }
    };
    
    const data = statsData[statType];
    if (!data) return;
    
    const modal = document.createElement('div');
    modal.className = 'stats-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${statType} 排行榜</h2>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="stats-list">
                        ${data.players.map((player, index) => `
                            <div class="stat-item ${index === 0 ? 'first' : ''}">
                                <div class="rank">${index + 1}</div>
                                <div class="player-info">
                                    <div class="name">${player.name}</div>
                                    <div class="team">${player.team}</div>
                                </div>
                                <div class="value">${player.value}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .stats-modal .stats-list {
            display: grid;
            gap: 10px;
        }
        .stats-modal .stat-item {
            display: flex;
            align-items: center;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
            transition: all 0.3s ease;
        }
        .stats-modal .stat-item.first {
            background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
            color: #333;
        }
        .stats-modal .stat-item:hover {
            transform: translateX(5px);
        }
        .stats-modal .rank {
            font-size: 24px;
            font-weight: bold;
            margin-right: 15px;
            min-width: 30px;
        }
        .stats-modal .player-info {
            flex: 1;
        }
        .stats-modal .name {
            font-weight: bold;
            font-size: 16px;
        }
        .stats-modal .team {
            color: #666;
            font-size: 14px;
        }
        .stats-modal .value {
            font-size: 18px;
            font-weight: bold;
            color: #2c3e50;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    const closeBtn = modal.querySelector('.close-btn');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', () => {
        modal.remove();
        style.remove();
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            modal.remove();
            style.remove();
        }
    });
}

// 初始化动画效果
function initAnimations() {
    // 滚动时显示元素
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 观察所有卡片元素
    const cards = document.querySelectorAll('.news-card, .team-card, .player-card, .stat-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// 滚动到新闻区域
function scrollToNews() {
    const newsSection = document.querySelector('#news');
    if (newsSection) {
        newsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// 添加页面加载动画
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 添加键盘导航支持
document.addEventListener('keydown', function(e) {
    // ESC键关闭所有模态框
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.news-modal, .team-modal, .player-modal, .stats-modal');
        modals.forEach(modal => modal.remove());
    }
});

// 添加触摸设备支持
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// 性能优化：防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 优化滚动事件
const debouncedScrollHandler = debounce(function() {
    updateActiveNavLink();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);
