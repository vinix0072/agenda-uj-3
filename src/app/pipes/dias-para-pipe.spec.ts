
import { DiasParaPipe } from './dias-para-pipe';

describe('DiasParaPipe', () => {
  const pipe = new DiasParaPipe();
  const hojeBase = new Date(2026, 10, 10); // 10/11/2026

  it('retorna Hoje para a mesma data', () => {
    expect(pipe.transform('2026-11-10', hojeBase)).toBe('Hoje');
  });

  it('retorna Amanhã para o dia seguinte', () => {
    expect(pipe.transform('2026-11-11', hojeBase)).toBe('Amanhã');
  });

  it('retorna Faltam X dias para datas futuras', () => {
    expect(pipe.transform('2026-11-20', hojeBase)).toBe('Faltam 10 dias');
    expect(pipe.transform('2026-12-01', hojeBase)).toBe('Faltam 21 dias');
  });

  it('retorna Encerrado para datas passadas', () => {
    expect(pipe.transform('2026-11-09', hojeBase)).toBe('Encerrado');
  });

  it('retorna vazio para string vazia', () => {
    expect(pipe.transform('', hojeBase)).toBe('');
  });
});
