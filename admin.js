// 관리자 인증 로직
const ADMIN_PASSWORD = "1234"; // 데모용 비밀번호

function checkAuth() {
    const pwd = prompt("관리자 비밀번호를 입력하세요:");
    if (pwd === ADMIN_PASSWORD) {
        document.getElementById('admin-body').style.display = 'flex';
        renderAdminUI();
    } else {
        alert("비밀번호가 틀렸습니다. 사용자 앱으로 이동합니다.");
        window.location.href = 'index.html';
    }
}

// 데이터 렌더링
function renderAdminUI() {
    const programs = DataManager.getPrograms();
    const guides = DataManager.getGuides();

    // 프로그램 리스트 렌더링
    const progHTML = programs.map(p => `
        <div class="item-row">
            <div>
                <strong>${p.title}</strong> (${p.tag}) - ${p.date}
            </div>
            <button class="delete-btn" onclick="deleteProgram(${p.id})">삭제</button>
        </div>
    `).join('');
    document.getElementById('admin-programs-list').innerHTML = progHTML || '<p>등록된 프로그램이 없습니다.</p>';

    // 가이드 리스트 렌더링
    const guideHTML = guides.map(g => `
        <div class="item-row">
            <div>
                <strong>${g.title}</strong> - ${g.desc}
            </div>
            <button class="delete-btn" onclick="deleteGuide(${g.id})">삭제</button>
        </div>
    `).join('');
    document.getElementById('admin-guides-list').innerHTML = guideHTML || '<p>등록된 가이드가 없습니다.</p>';
}

// 추가 및 삭제 로직
window.addProgram = function() {
    const title = document.getElementById('prog-title').value;
    const date = document.getElementById('prog-date').value;
    const tag = document.getElementById('prog-tag').value;
    
    if(!title || !date || !tag) return alert('모든 필드를 입력해주세요.');

    const programs = DataManager.getPrograms();
    const newId = programs.length > 0 ? Math.max(...programs.map(p => p.id)) + 1 : 1;
    
    programs.push({ id: newId, title, date, tag, liked: false });
    DataManager.savePrograms(programs);
    
    // 필드 초기화 및 리렌더링
    document.getElementById('prog-title').value = '';
    document.getElementById('prog-date').value = '';
    document.getElementById('prog-tag').value = '';
    renderAdminUI();
    alert('프로그램이 추가되었습니다!');
};

window.deleteProgram = function(id) {
    let programs = DataManager.getPrograms();
    programs = programs.filter(p => p.id !== id);
    DataManager.savePrograms(programs);
    renderAdminUI();
};

window.addGuide = function() {
    const title = document.getElementById('guide-title').value;
    const desc = document.getElementById('guide-desc').value;
    
    if(!title || !desc) return alert('모든 필드를 입력해주세요.');

    const guides = DataManager.getGuides();
    const newId = guides.length > 0 ? Math.max(...guides.map(g => g.id)) + 1 : 1;
    
    guides.push({ id: newId, title, desc, checked: false });
    DataManager.saveGuides(guides);
    
    document.getElementById('guide-title').value = '';
    document.getElementById('guide-desc').value = '';
    renderAdminUI();
    alert('가이드가 추가되었습니다!');
};

window.deleteGuide = function(id) {
    let guides = DataManager.getGuides();
    guides = guides.filter(g => g.id !== id);
    DataManager.saveGuides(guides);
    renderAdminUI();
};

// 시작 시 인증 체크
document.addEventListener('DOMContentLoaded', checkAuth);
