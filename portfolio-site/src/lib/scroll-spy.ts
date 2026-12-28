// 스크롤에 따라 지금 보고 있는 구역의 링크에 aria-current 를 붙인다. 머리글 메뉴와 프로젝트 상세의 목차가 쓴다.

/** links 가운데 이 페이지 안의 구역(#이름)을 가리키는 것만 다룬다. 어느 구역에도 닿지 않으면 표시를 모두 지운다. */
export function followScroll(links: HTMLAnchorElement[]): void {
  const items = links.flatMap((link) => {
    const target = link.hash && document.getElementById(decodeURIComponent(link.hash.slice(1)));
    return target ? [{ link, target }] : [];
  });
  if (items.length === 0) return;

  const update = () => {
    const bar = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
    const line = bar + window.innerHeight * 0.23;
    let current = items.findLastIndex(({ target }) => target.getBoundingClientRect().top <= line);

    // 마지막 구역들은 짧아서 기준선까지 올라오지 못할 수 있다.
    // 맨 아래까지 내렸으면 방금 누른 구역이 보일 때는 그 구역으로, 아니면 마지막 구역으로 본다.
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      const chosen = items.find(({ link }) => link.hash === window.location.hash);
      const visible = chosen !== undefined && chosen.target.getBoundingClientRect().top >= bar - 2;
      current = visible ? items.indexOf(chosen) : items.length - 1;
    }

    items.forEach(({ link }, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', update);
  update();
}
