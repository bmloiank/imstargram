// Bootstrap 모달 인스턴스 초기화
const infoModalEl = document.getElementById('infoModal');
const infoModal = new bootstrap.Modal(infoModalEl);
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');

function showMessage(title, message) {
    modalTitle.textContent = title;
    modalContent.textContent = message;
    infoModal.show();
}

// 비밀번호 '표시/숨기기' 토글
function setupPasswordToggle(inputId, btnId) {
const inputEl = document.getElementById(inputId);
const btnEl = document.getElementById(btnId);

inputEl.addEventListener('input', () => {
    btnEl.classList.toggle('d-none', inputEl.value.length === 0);
});

btnEl.addEventListener('click', () => {
    const isPassword = inputEl.type === 'password';
    inputEl.type = isPassword ? 'text' : 'password';
    btnEl.textContent = isPassword ? '숨기기' : '표시';
});
}

setupPasswordToggle('password', 'togglePassword');
setupPasswordToggle('passwordConfirm', 'togglePasswordConfirm');

// 폼 제출 및 유효성 검사
const form = document.getElementById('signupForm');
const errorMessage = document.getElementById('errorMessage');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorMessage.classList.add('d-none');

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const passwordConfirm = document.getElementById('passwordConfirm').value;
    const nickname = document.getElementById('nickname').value.trim();
    const username = document.getElementById('username').value.trim();

    if (!email || !password || !passwordConfirm || !nickname || !username) {
        showError('모든 필수 항목을 입력해주세요.');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('유효한 이메일 주소를 입력해주세요.');
        return;
    }

    if (password.length < 6) {
        showError('비밀번호는 최소 6자 이상이어야 합니다.');
        return;
    }

    if (password !== passwordConfirm) {
        showError('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
        return;
    }

    const usernameRegex = /^[a-zA-Z0-9._]+$/;
    if (!usernameRegex.test(username)) {
        showError('사용자 이름에는 영문자, 숫자, 밑줄(_), 마침표(.)만 사용할 수 있습니다.');
        return;
    }

    const summary = `이메일: ${email}\n닉네임: ${nickname}\n사용자 이름: ${username}`;
    showMessage('가입 완료!', `Imstagram juha 계정 생성이 완료되었습니다.\n\n${summary}`);
    form.reset();
    document.getElementById('togglePassword').classList.add('d-none');
    document.getElementById('togglePasswordConfirm').classList.add('d-none');
});

function showError(msg) {
    errorMessage.textContent = msg;
    errorMessage.classList.remove('d-none');
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
}