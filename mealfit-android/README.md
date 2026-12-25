# 한끼핏 Android 패키징 시작점

이 프로젝트는 저장소의 ../mealfit 웹 자산을 Android 앱 컨테이너에 패키징합니다. package name은 정해져 있지 않아 기본값을 두지 않았습니다. 소유자가 승인한 repository variable MEALFIT_APP_ID 없이는 동기화와 빌드가 중단됩니다.

## 로컬

Node.js LTS, Android Studio/SDK, JDK를 준비하고 이 폴더에서 MEALFIT_APP_ID를 설정한 뒤 npm install, npx cap add android, npx cap sync android를 실행합니다. Android Studio에서 생성된 android 프로젝트를 열어 실기기 동작을 확인하세요.

## 서명

GitHub Actions 산출물은 unsigned AAB입니다. Play Console에 올리기 전에 소유자가 관리하는 Play App Signing/업로드 키 절차를 완료해야 합니다. 키 파일과 암호를 저장소에 커밋하지 마세요.

## Android 검증 필요

이 패키징 기반만으로 Play 출시 기능 검증이 완료된 것은 아닙니다. WebView에서 카메라/사진 선택, OCR 네트워크, 공유 대상, PNG/JSON 저장, PDF 인쇄가 예상대로 동작하는지 실제 Android 기기에서 확인해야 합니다. 필요하면 앱 코드에 native bridge를 추가한 뒤 기능을 수정해야 합니다. localStorage 기록은 기기별로 저장되며 계정 동기화는 없습니다.
