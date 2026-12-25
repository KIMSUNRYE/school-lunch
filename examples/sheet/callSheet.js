    // 구글 시트 웹 앱 주소 (이 파일은 누구나 볼 수 있으니 이름이나 학번은 저장하지 않는다)
    const SHEET_URL = "demo://sheet";

    // 시트와 주고받는 함수. 연결하지 못하면 화면 맨 위에 빨간 글씨로 알려 준다
    //   저장: await callSheet({ date: 급식 날짜 여덟 자리, menu: 메뉴 이름 })
    //   읽기: (await callSheet({ date: 급식 날짜 여덟 자리 })).counts  →  { 메뉴 이름: 하트 수 }
    async function localSheet(values) {
      const key = "seohyun-lunch-review:" + (location.pathname || "demo");
      let rows = [];
      try { rows = JSON.parse(localStorage.getItem(key) || "[]"); } catch (_) { rows = window.__localReviewRows || []; }
      if (values.menu) {
        const c = String(values.code || "").trim().toUpperCase();
        if (Object.hasOwn(values, "code") && (!c || rows.some(r => r.date === values.date && r.code === c))) {
          return {ok:false, error: c ? "이 참가 코드는 오늘 이미 투표했습니다." : "참가 코드를 넣으세요."};
        }
        rows.push({date:String(values.date), menu:String(values.menu), code:c});
        window.__localReviewRows = rows;
        try { localStorage.setItem(key, JSON.stringify(rows)); } catch (_) {}
        return {ok:true, counts:{}};
      }
      const counts={};
      for (const r of rows) if (!values.date || r.date === values.date) counts[r.menu]=(counts[r.menu]||0)+1;
      return {ok:true,counts};
    }
    async function callSheet(values) {
      const notice = document.getElementById("sheetNotice") || document.createElement("p");
      notice.id = "sheetNotice";
      notice.style = "color: #c00; background: #fff; position: sticky; top: 0; margin: 0;";
      document.body.prepend(notice);
      if (values.menu) { notice.textContent = ""; document.body.inert = true; }   // 저장하는 동안 두 번 눌리지 않게 잠근다
      let result;
      try {
        result = await localSheet(values); // 검토판: 외부로 쓰지 않음
      } catch (e) {
        result = { ok: false, error: "이 브라우저에서 모의 저장에 실패했습니다." };
      }
      if (values.menu) document.body.inert = false;
      if (!result.ok) notice.textContent = "⚠️ " + result.error;
      return { counts: {}, ...result };
    }
