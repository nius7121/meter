# 거리 측정 앱 (OpenStreetMap Nominatim)

간단한 웹앱으로 출발지와 도착지를 입력하면 OpenStreetMap Nominatim으로 좌표를 조회하고 총 거리를 계산합니다.

## 주요 기능
- 출발지 / 도착지 입력
- 실제 명칭 기반 검색
- 총 거리 계산 (Haversine 공식)
- "지도에서 보기" 버튼으로 OpenStreetMap 경로 화면 이동

## Netlify 배포
1. Git 리포지토리에 이 폴더를 커밋합니다.
2. Netlify에 로그인 후 새 사이트를 연결합니다.
3. 배포 설정:
   - 빌드 명령: 없음
   - publish 디렉토리: `.`
4. 배포를 시작하면 웹앱이 바로 서비스됩니다.

## 로컬 실행
브라우저에서 `index.html` 파일을 열거나 간단한 정적 서버를 사용하세요.
