/* 자동 생성 — scripts/coupang_free_insight.py 가 만든다. 직접 고치지 말 것. */
window.HS_INSIGHT = {
  "generated_at": "2026-11-30T08:40:00+09:00",
  "generated_label": "2026-11-30 08:40",
  "seller": "늘봄상회",
  "channel": "쿠팡(판매자배송)",
  "fee": {
    "rate": 11.66,
    "includes_vat": true,
    "label": "신선식품 10.6% + VAT = 11.66%"
  },
  "source": {
    "capture": "gongmaemul-test/helpstore/data/insight_capture_2026-11-30.json",
    "captured_at": "2026-11-30T08:35:00+09:00",
    "method": "원격 브라우저로 쿠팡 상품페이지 직접 열람(화면 표시값)",
    "direct_http": "직접 요청 403 차단 — 캡처값 사용",
    "fetch_results": [
      {
        "sku": "1호 엔비사과 5kg",
        "status": 403,
        "ok": false,
        "error": "Access Denied — 서버 요청 차단"
      },
      {
        "sku": "2호 레드키위 3kg",
        "status": 403,
        "ok": false,
        "error": "Access Denied — 서버 요청 차단"
      },
      {
        "sku": "3호 레드향 2kg",
        "status": 403,
        "ok": false,
        "error": "Access Denied — 서버 요청 차단"
      },
      {
        "sku": "4호 황금향 5kg",
        "skipped": "노출상품ID 미확인"
      }
    ],
    "verified_live": "3/4종 상품페이지 직접 확인"
  },
  "items": [
    {
      "sku": "1호 엔비사과 5kg",
      "product_id": "9835855248",
      "url": "https://www.coupang.com/vp/products/9835855248",
      "title": "26년산 엔비사과 5kg 가정용 사과 랜덤과 산지직송",
      "title_length": 29,
      "supply": 12900.0,
      "meta": "26년산 · 5kg(가정용 혼합) · CJ대한통운 · 도서산간 배송불가",
      "verified_live": true,
      "live_note": "표시된 상품평 8건 모두 판매자 늘봄상회 · 별점 5점 100%",
      "product_id_note": null,
      "price": {
        "final": 21900,
        "base": 22900,
        "coupon": 1000,
        "list": 34900,
        "unit_note": "100g당 438원"
      },
      "reviews": 8,
      "sold_out": false,
      "status": "판매중",
      "delivery": "모레(수) 12/2 도착 예정",
      "seller": "늘봄상회",
      "item_winner": "배지 없음(상품페이지 기준)",
      "margin": {
        "price": 21900,
        "fee": 2553.54,
        "contribution": 6446.46,
        "rate": 29.44,
        "bep_roas": 339.7,
        "formula": "실결제가 − 원가 − 수수료(11.66%, VAT 포함)"
      },
      "promo10": {
        "price": 19710,
        "fee": 2298.19,
        "contribution": 4511.81,
        "rate": 22.89,
        "warn": false,
        "verdict": "가능 — 10% 특가 후 마진율 22.9%"
      },
      "review_gate": {
        "cost_per": 2420.0,
        "total_cost": 24200.0,
        "diff": 40264.6,
        "eligible": true,
        "verdict": "10건 채우는 동안 40,265원 남음 — 리뷰 이벤트 진행 가능"
      },
      "title_check": {
        "verdict": "등록 가능",
        "errors": 0,
        "warnings": 0,
        "issues": [],
        "blocks": {
          "중량·수량": true,
          "연식·산지": true,
          "유형": true
        },
        "extra_warnings": [],
        "rewrite": "26년산 엔비사과 5kg 가정용 사과 랜덤과 산지직송"
      }
    },
    {
      "sku": "2호 레드키위 3kg",
      "product_id": "9842708680",
      "url": "https://www.coupang.com/vp/products/9842708680",
      "title": "26년산 레드키위 3kg 대과 고당도 산지직송 제철과일",
      "title_length": 30,
      "supply": 16100.0,
      "meta": "26년산 · 3kg(대과) · CJ대한통운 · 도서산간 배송불가",
      "verified_live": true,
      "live_note": "등록된 상품평 없음",
      "product_id_note": null,
      "price": {
        "final": 23900,
        "base": 24900,
        "coupon": 1000,
        "list": 57800,
        "unit_note": "100g당 797원"
      },
      "reviews": 0,
      "sold_out": false,
      "status": "판매중",
      "delivery": "목요일 12/3 도착 예정",
      "seller": "늘봄상회",
      "item_winner": "배지 없음(상품페이지 기준)",
      "margin": {
        "price": 23900,
        "fee": 2786.74,
        "contribution": 5013.26,
        "rate": 20.98,
        "bep_roas": 476.7,
        "formula": "실결제가 − 원가 − 수수료(11.66%, VAT 포함)"
      },
      "promo10": {
        "price": 21510,
        "fee": 2508.07,
        "contribution": 2901.93,
        "rate": 13.49,
        "warn": true,
        "verdict": "주의 — 10% 특가 시 마진율 13.5%로 기준 15% 미만"
      },
      "review_gate": {
        "cost_per": 2420.0,
        "total_cost": 24200.0,
        "diff": 25932.6,
        "eligible": true,
        "verdict": "10건 채우는 동안 25,933원 남음 — 리뷰 이벤트 진행 가능"
      },
      "title_check": {
        "verdict": "등록 가능",
        "errors": 0,
        "warnings": 1,
        "issues": [
          {
            "severity": "warn",
            "area": "표시광고",
            "message": "`고당도` — 당도 측정 근거 없으면 표시광고법 제3조 실증 부담"
          }
        ],
        "blocks": {
          "중량·수량": true,
          "연식·산지": true,
          "유형": true
        },
        "extra_warnings": [],
        "rewrite": "26년산 레드키위 3kg 대과 고당도 산지직송 제철과일"
      }
    },
    {
      "sku": "3호 레드향 2kg",
      "product_id": "9842727829",
      "url": "https://www.coupang.com/vp/products/9842727829",
      "title": "26년산 레드향 고당도 산지직송 제철과일",
      "title_length": 22,
      "supply": 13700.0,
      "meta": "26년산 · 2kg · CJ대한통운 · 도서산간 배송불가",
      "verified_live": true,
      "live_note": "등록된 상품평 없음",
      "product_id_note": null,
      "price": {
        "final": 21900,
        "base": 22900,
        "coupon": 1000,
        "list": 45800,
        "unit_note": "100g당 1,095원"
      },
      "reviews": 0,
      "sold_out": false,
      "status": "판매중",
      "delivery": "목요일 12/3 도착 예정",
      "seller": "늘봄상회",
      "item_winner": "배지 없음(상품페이지 기준)",
      "margin": {
        "price": 21900,
        "fee": 2553.54,
        "contribution": 5646.46,
        "rate": 25.78,
        "bep_roas": 387.9,
        "formula": "실결제가 − 원가 − 수수료(11.66%, VAT 포함)"
      },
      "promo10": {
        "price": 19710,
        "fee": 2298.19,
        "contribution": 3711.81,
        "rate": 18.83,
        "warn": false,
        "verdict": "가능 — 10% 특가 후 마진율 18.8%"
      },
      "review_gate": {
        "cost_per": 2420.0,
        "total_cost": 24200.0,
        "diff": 32264.6,
        "eligible": true,
        "verdict": "10건 채우는 동안 32,265원 남음 — 리뷰 이벤트 진행 가능"
      },
      "title_check": {
        "verdict": "등록 가능",
        "errors": 0,
        "warnings": 1,
        "issues": [
          {
            "severity": "warn",
            "area": "표시광고",
            "message": "`고당도` — 당도 측정 근거 없으면 표시광고법 제3조 실증 부담"
          }
        ],
        "blocks": {
          "중량·수량": false,
          "연식·산지": true,
          "유형": true
        },
        "extra_warnings": [
          "상품명에 중량·수량이 없다 — 5블록(브랜드·모델·유형·특징·사이즈/수량) 중 한 칸 비어 있음"
        ],
        "rewrite": "26년산 레드향 고당도 산지직송 제철과일"
      }
    },
    {
      "sku": "4호 황금향 5kg",
      "product_id": "16478452010",
      "url": null,
      "title": "26년산 제주 노지 황금향 5kg 박스포함 과일 실중량 4.5kg 내외 산지직송",
      "title_length": 44,
      "supply": 8500.0,
      "meta": "제주 노지 황금향 · 박스포함 실중량 4.5kg 내외",
      "verified_live": false,
      "live_note": "노출상품ID를 아직 모른다. 16478452010은 WING 등록상품ID라 /vp/products/ 주소로는 열리지 않는다(상품을 찾을 수 없음). 판매가는 11/27 감사 기록값.",
      "product_id_note": "WING 등록상품ID. 노출상품ID 미확인 → 상품페이지 직접 확인 불가",
      "price": {
        "final": 13900,
        "base": null,
        "coupon": null,
        "list": null,
        "unit_note": null
      },
      "reviews": null,
      "sold_out": null,
      "status": null,
      "delivery": null,
      "seller": "늘봄상회",
      "item_winner": "11/26 WING 상품목록에서 아이템위너 표시 확인",
      "margin": {
        "price": 13900,
        "fee": 1620.74,
        "contribution": 3779.26,
        "rate": 27.19,
        "bep_roas": 367.8,
        "formula": "실결제가 − 원가 − 수수료(11.66%, VAT 포함)"
      },
      "promo10": {
        "price": 12510,
        "fee": 1458.67,
        "contribution": 2551.33,
        "rate": 20.39,
        "warn": false,
        "verdict": "가능 — 10% 특가 후 마진율 20.4%"
      },
      "review_gate": {
        "cost_per": 2420.0,
        "total_cost": 24200.0,
        "diff": 13592.6,
        "eligible": true,
        "verdict": "10건 채우는 동안 13,593원 남음 — 리뷰 이벤트 진행 가능"
      },
      "title_check": {
        "verdict": "등록 가능",
        "errors": 0,
        "warnings": 0,
        "issues": [],
        "blocks": {
          "중량·수량": true,
          "연식·산지": true,
          "유형": true
        },
        "extra_warnings": [],
        "rewrite": "26년산 제주 노지 황금향 5kg 박스포함 과일 실중량 4.5kg 내외 산지직송"
      }
    }
  ],
  "wing_only": [
    {
      "label": "구매 고객 성별·연령",
      "why": "쿠팡 WING 비즈니스 인사이트의 구매고객 통계에서만 제공"
    },
    {
      "label": "지역별 판매",
      "why": "WING 지역별 분석(시·도 드릴다운)에서만 제공"
    },
    {
      "label": "아이템위너 점유율·BUP/BAP",
      "why": "WING 아이템위너 분석 화면 전용"
    },
    {
      "label": "외부 유입 채널별 주문·공헌이익",
      "why": "WING 외부 유입 분석 전용(2026-11-16 BETA)"
    },
    {
      "label": "실제 판매 수량·전환 퍼널",
      "why": "상품페이지에 없다 — WING 판매·유입 지표"
    }
  ],
  "how_to_read": [
    "실결제가 = 표시 판매가 − 즉시할인 쿠폰. 쿠폰은 등록 화면에서 바뀌므로 하루 한 번 다시 읽는다.",
    "공헌이익 = 실결제가 − 원가 − 수수료. 광고비·반품·포장은 상품페이지에 없어 넣지 않았다.",
    "10% 특가 판정은 '공헌이익 ÷ 실결제가'. 15% 미만이면 동곤 님 기준 아래다.",
    "리뷰 이벤트는 1건 2,420원(VAT 포함)·10건 24,200원. 기여이익 × 10 이 24,200원을 넘어야 손해가 아니다."
  ],
  "summary": {
    "items": 4,
    "reviews_total": 8,
    "contribution_avg": 5221,
    "promo_warn": [
      "2호 레드키위 3kg"
    ],
    "review_pass": [
      "1호 엔비사과 5kg",
      "2호 레드키위 3kg",
      "3호 레드향 2kg",
      "4호 황금향 5kg"
    ]
  }
};
