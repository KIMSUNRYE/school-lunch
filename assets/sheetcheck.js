// 연습판 모의 점검: 실제 시트 연결/데이터 전송 없음.
(function () {
  const b=document.getElementById('sheetCheck'), out=document.getElementById('sheetResult');
  if(!b || !out) return;
  b.addEventListener('click',function(){
    out.className='ok';
    out.textContent='✓ 로컬 예시 모드입니다. 실제 구글 시트에는 접근하지 않았습니다. 아래 예제는 이 브라우저 안에서만 저장합니다.';
  });
})();
