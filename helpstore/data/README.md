# 무료 인사이트 스냅샷 (data/)

`insight_snapshot.json` / `insight_snapshot.js` — 늘봄상회 쿠팡 4종을 상품페이지에서 직접 읽어
공헌이익까지 계산한 결과입니다. `insight_snapshot.js`는 페이지가 그대로 읽는 파일
(`window.HS_INSIGHT`)이고, `.json`은 같은 내용의 기록용입니다.

## 만드는 방법

워크스페이스의 `scripts/coupang_free_insight.py`(쿠팡 MD 규칙 엔진 `coupang_md.py` 사용)가
`insight_capture_*.json`(원격 브라우저로 상품페이지에서 읽은 실측값)을 넣어 두 파일을 다시 만듭니다.

    python3 scripts/coupang_free_insight.py            # 캡처값으로 계산·저장
    python3 scripts/coupang_free_insight.py --fetch    # 상품페이지 직접 수집 1회 시도(쿠팡은 403으로 막음)
    python3 scripts/coupang_free_insight.py --check    # 11/30 감사표와 공헌이익 대조

## 담는 값과 담지 않는 값

- 담는다: 노출상품명·실결제가(쿠폰 반영)·정가·상품평 수·품절 여부·배송 예정일·판매자,
  그리고 실결제가에서 원가·수수료(신선 11.66%, VAT 포함)를 뺀 공헌이익, 10% 특가 시 공헌이익,
  리뷰 이벤트(1건 2,420원) 손익, 상품명 표시광고·구조 검사 결과.
- 담지 않는다: 성별·연령, 지역별 판매, 아이템위너 점유율, 외부 유입 채널별 주문 같은
  쿠팡 WING 비즈니스 인사이트 전용 지표. 외부에서 수집할 수 없어 화면에도 값 대신 이유만 적습니다.

## 주의

- 쿠팡은 브라우저가 아닌 요청을 403으로 막습니다. 그래서 실측은 사람이 보는 화면(원격 브라우저)에서 읽고,
  그 사실(`source.method`, `source.direct_http`)을 파일에 남깁니다.
- 4호 황금향은 WING 등록상품ID(`16478452010`)만 있고 노출상품ID를 모릅니다. 그래서 `verified_live: false`로
  두고 판매가는 직전 감사 기록값을 씁니다. 노출상품ID를 확인하면 캡처 파일에 넣고 다시 생성하세요.
- 쿠폰·판매가는 하루에도 바뀝니다. 스냅샷의 `generated_at`을 보고 오래된 값은 다시 읽으세요.
