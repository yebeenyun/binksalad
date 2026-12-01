import React, { useEffect, useRef } from 'react';
import logoUrl from '../favicon.svg';

export const onboardingSteps = [
  {
    page: 'dashboard', section: '대시보드', title: '이번 달 돈의 흐름을 보세요',
    text: '오른쪽 위의 조회 월을 바꾸면 수입·지출·순저축이 함께 바뀝니다. 처음에 0원이어도 괜찮아요. 지금은 화면만 둘러보고, 실제 거래는 나중에 넣습니다.'
  },
  {
    page: 'households', section: '가계 관리', target: 'tour-accounts', title: '계좌에 알아보기 쉬운 이름을 붙이세요',
    text: '카카오뱅크 계좌 별칭에 ‘생활비 통장’처럼 이름을 붙입니다. 개인 통장과 따로 공유하고 싶다면 먼저 빈 공용 가계부를 만드세요.',
    memberText: '상단의 현재 가계부에서 개인·공용 장부를 구분하세요. 여기에서 이 가계부에 등록된 계좌 별칭과 구성원을 확인할 수 있습니다.'
  },
  {
    page: 'import', section: '가져오기', title: '명세서는 확인한 뒤 저장하세요',
    text: '계좌 별칭과 은행에서 받은 XLSX 파일을 골라 미리보기를 만듭니다. 같은 계좌의 중복 행은 자동으로 제외돼요. 확정하기 전에는 거래가 저장되지 않습니다.',
    memberText: '이 화면에서는 소유자·관리자가 올린 파일의 처리 이력을 볼 수 있어요. 추가 건수와 중복 건수를 확인하고, 새 파일은 관리자에게 전달하세요.'
  },
  {
    page: 'transactions', section: '거래 내역', title: '내가 찾는 거래만 골라 보세요',
    text: '월·계좌·카테고리를 고르거나 거래 내용을 검색하세요. 직접 추가 버튼으로 수입·지출을 기록할 수도 있습니다.',
    viewerText: '월·계좌·카테고리를 고르거나 거래 내용을 검색하세요. 조회 전용으로 참여한 장부이므로 거래를 추가하거나 수정하지는 않습니다.'
  },
  {
    page: 'households', section: '구성원 초대', target: 'tour-members', title: '공유 범위를 먼저 확인하세요',
    text: '초대는 한 계좌가 아니라 이 가계부 전체를 공유합니다. 권한을 고르고 한 사람에게만 링크를 보내세요. 카카오톡 공유가 없어도 링크 복사로 전달할 수 있어요.',
    memberText: '이 장부의 구성원은 같은 거래를 봅니다. 다른 사람도 함께 봐야 한다면 소유자에게 초대를 요청하세요. 내 다른 가계부까지 공유되지는 않습니다.'
  },
  {
    page: 'settings', section: '설정', title: '이제 내 가계부를 시작하세요',
    text: '카카오 계정 연결은 선택 사항이에요. 자세한 설명은 이용 가이드에서, 이 둘러보기는 설정의 ‘튜토리얼 다시 보기’에서 언제든 열 수 있습니다.'
  }
];

export function Onboarding({ index, canManage, canEdit, onStep, onDismiss }) {
  const ref = useRef(null);
  const step = onboardingSteps[index];
  const text = (!canEdit && step.viewerText) || (!canManage && step.memberText) || step.text;
  const last = index === onboardingSteps.length - 1;

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    const target = step.target && document.getElementById(step.target);
    if (target) target.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  }, [step]);

  return <dialog className="tour-panel" ref={ref} aria-labelledby="tour-title" aria-describedby="tour-body"
    onKeyDown={event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onDismiss();
      }
    }}
    onCancel={event => { event.preventDefault(); onDismiss(); }}>
    <div className="tour-heading">
      <img src={logoUrl} width="28" height="28" alt=""/>
      <strong>가계부 둘러보기</strong>
      <button type="button" className="tour-skip" onClick={onDismiss}>건너뛰기</button>
    </div>
    <div className="tour-copy" aria-live="polite" aria-atomic="true">
      <p className="tour-progress">{index + 1} / {onboardingSteps.length} · {step.section}</p>
      <h2 id="tour-title">{step.title}</h2>
      <p id="tour-body">{text}</p>
    </div>
    <div className="tour-controls">
      <button type="button" className="secondary-button" disabled={index === 0} onClick={() => onStep(index - 1)}>이전</button>
      <button type="button" className="modal-primary" onClick={() => last ? onDismiss() : onStep(index + 1)}>{last ? '완료' : '다음'}</button>
    </div>
  </dialog>;
}
