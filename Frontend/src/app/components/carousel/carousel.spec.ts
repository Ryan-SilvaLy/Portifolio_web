import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Carousel } from './carousel';

const prints = [
  { src: 'a.webp', caption: 'Estoque' },
  { src: 'b.webp', caption: 'Pedidos' },
  { src: 'c.webp', caption: 'Painel' },
];

describe('Carousel', () => {
  let fixture: ComponentFixture<Carousel>;
  let element: HTMLElement;
  let track: HTMLElement;
  let scrolledTo: number[];

  const create = async (images = prints) => {
    fixture = TestBed.createComponent(Carousel);
    fixture.componentRef.setInput('prints', images);
    fixture.componentRef.setInput('label', 'ALO Controle');
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
    track = element.querySelector<HTMLElement>('.track')!;
    scrolledTo = [];
    // O jsdom não calcula layout nem rolagem.
    Object.defineProperty(track, 'clientWidth', { value: 500 });
    track.scrollTo = ((options: ScrollToOptions) => {
      scrolledTo.push(options.left!);
      track.scrollLeft = options.left!;
    }) as typeof track.scrollTo;
  };

  const click = async (label: string) => {
    element.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!.click();
    await fixture.whenStable();
  };

  const caption = () => element.querySelector('.bar p')!.textContent!.replace(/\s+/g, ' ').trim();

  it('should show every print and link it to the full image', async () => {
    await create();
    const links = Array.from(element.querySelectorAll('.track a'));

    expect(links.map((link) => link.getAttribute('href'))).toEqual(prints.map(({ src }) => src));
    expect(links[1].getAttribute('aria-label')).toBe('Ampliar: Pedidos');
    expect(element.getAttribute('aria-label')).toBe('Telas do projeto ALO Controle');
    expect(caption()).toBe('Estoque 1 de 3');
  });

  it('should go forward and back, wrapping at both ends', async () => {
    await create();

    await click('Tela anterior');
    expect(caption()).toBe('Painel 3 de 3');
    await click('Próxima tela');
    expect(caption()).toBe('Estoque 1 de 3');
    await click('Próxima tela');
    expect(caption()).toBe('Pedidos 2 de 3');
    expect(scrolledTo).toEqual([1000, 0, 500]);
  });

  it('should follow a swipe and continue from the print on screen', async () => {
    await create();
    track.scrollLeft = 480;
    track.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();
    expect(caption()).toBe('Pedidos 2 de 3');

    await click('Próxima tela');
    expect(caption()).toBe('Painel 3 de 3');
  });

  it('should keep the target caption while the buttons animate the scroll', async () => {
    await create();
    await click('Tela anterior');
    track.scrollLeft = 300;
    track.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();

    expect(caption()).toBe('Painel 3 de 3');
  });

  it('should bring a print into view when it receives keyboard focus', async () => {
    await create();
    element.querySelectorAll('.track a')[2].dispatchEvent(new Event('focus'));
    await fixture.whenStable();

    expect(scrolledTo).toEqual([1000]);
    expect(caption()).toBe('Painel 3 de 3');
  });

  it('should hide the buttons when there is a single print', async () => {
    await create(prints.slice(0, 1));

    expect(element.querySelectorAll('button').length).toBe(0);
  });
});
