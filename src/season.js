// 12월 한 달은 크리스마스 테마. 1월이 되면 저절로 원래 모습으로 돌아간다.
// 주소 뒤에 ?theme=xmas 를 붙이면 다른 달에도 미리 볼 수 있고, ?theme=plain 이면 끈다.
const forced = new URLSearchParams(window.location.search).get('theme');

export const isXmas = forced ? forced === 'xmas' : new Date().getMonth() === 11;
