import React, { useEffect, useRef, useState } from 'react';

let sdkLoad;
function loadKakao(key) {
  if (!sdkLoad) {
    sdkLoad = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js';
      script.integrity = 'sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj';
      script.crossOrigin = 'anonymous';
      script.onload = () => resolve(window.Kakao);
      script.onerror = () => {
        script.remove();
        sdkLoad = undefined;
        reject(new Error('카카오 공유 도구를 불러오지 못했습니다.'));
      };
      document.head.appendChild(script);
    });
  }
  return sdkLoad.then(kakao => {
    if (!kakao.isInitialized()) kakao.init(key);
    return kakao;
  });
}

export function InviteDelivery({ invitation }) {
  const [kakao, setKakao] = useState(null);
  const [message, setMessage] = useState('');
  const field = useRef(null);
  const url = new URL(invitation.inviteUrl, window.location.origin).href;
  const key = invitation.kakaoJavaScriptKey;

  useEffect(() => {
    if (!key) return;
    let active = true;
    loadKakao(key).then(sdk => { if (active) setKakao(sdk); })
      .catch(() => { if (active) setMessage('카카오 공유 도구를 시작하지 못했습니다. 링크를 복사해 전달하세요.'); });
    return () => { active = false; };
  }, [key]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage('복사했습니다. 초대할 사람의 채팅방에 붙여넣으세요.');
    } catch {
      field.current.focus();
      field.current.select();
      setMessage('자동 복사를 사용할 수 없습니다. 선택된 주소를 직접 복사하세요.');
    }
  }

  async function share() {
    const link = { webUrl: url, mobileWebUrl: url };
    try {
      await kakao.Share.sendDefault({
        objectType: 'text', text: '빙크샐러드 공용 가계부 초대입니다. 아래에서 권한을 확인하고 참여하세요.',
        link, buttons: [{ title: '초대 확인', link }]
      });
    } catch {
      setMessage('카카오톡 공유를 열지 못했습니다. 등록 도메인과 팝업 허용을 확인하거나 링크를 복사하세요.');
    }
  }

  return <div className="invite-link-field">
    <label>새 초대 링크<input ref={field} readOnly value={url} onFocus={event => event.target.select()}/></label>
    <div className="share-actions">
      {key && <button type="button" className="secondary-button kakao-connect-button" disabled={!kakao} onClick={share}>카카오톡으로 초대</button>}
      <button type="button" className="secondary-button" onClick={copy}>링크 복사</button>
    </div>
    <small>한 사람에게만 전달하세요. {!key && '카카오 설정 없이도 복사한 링크를 카카오톡·문자로 보낼 수 있습니다.'}</small>
    {['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) && <small>현재 주소는 이 컴퓨터 전용입니다. 상대방도 열 수 있는 서버 주소로 접속해 초대를 만드세요.</small>}
    <span role="status">{message}</span>
  </div>;
}
