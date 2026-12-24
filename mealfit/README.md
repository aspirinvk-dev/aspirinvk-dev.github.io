# 한끼핏

한끼핏은 한국어 PWA 프로토타입입니다. 홈 화면에는 세 가지 진입 버튼만 두었습니다: 이름으로 등록, 사진으로 등록, 식재료 목록. 각 버튼을 누르면 별도 단계로 이동합니다. 식재료와 사진은 브라우저 localStorage에 저장됩니다.

## 사진 및 오프라인 영양 추정

사진에 영양성분표가 없으면 앱 내 기본 식품표에서 음식 종류와 중량을 선택해 열량·단백질을 계산할 수 있습니다. 계산은 기기 안에서 실행되며 서버 연결이 필요하지 않습니다. 기본 식품표는 자주 쓰는 18개 식품의 대표값/100g이며 품종과 조리법에 따라 달라질 수 있는 참고 추정치입니다. 자세한 식품정보는 [식약처 K-FIND 식품영양성분 데이터베이스](https://various.foodsafetykorea.go.kr/nutrient/)와 [농촌진흥청 농식품 올바로](https://www.nics.go.kr/food/kfi/fct/fctFoodSrch/list)에서 확인할 수 있습니다.

사진 속 글자 자동 인식(OCR)은 Tesseract.js와 한국어 학습 데이터를 외부 CDN에서 불러옵니다. 처음 OCR을 사용할 때는 인터넷 연결이 필요하며, OCR을 사용할 수 없어도 음식 종류와 중량을 직접 선택하는 영양 계산은 오프라인으로 가능합니다. 음식 종류와 실제 중량은 사진 한 장만으로 정확히 판별하기 어려워 사용자가 선택·입력해야 합니다.

## 웹 앱

https://aspirinvk-dev.github.io/mealfit/

## Android / Play Console

현재 산출물은 웹/PWA 프로토타입입니다. Google Play 제출용 Android App Bundle(.aab), 서명 키, Play Console 등록 정보는 별도 준비가 필요합니다.

