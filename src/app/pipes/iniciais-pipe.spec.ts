
import { IniciaisPipe } from './iniciais-pipe';

describe('IniciaisPipe', () => {
  const pipe = new IniciaisPipe();

  it('extrai primeira e última inicial ignorando preposições', () => {
    expect(pipe.transform('Maria da Silva Santos')).toBe('MS');
  });

  it('trata espaços extras e letras minúsculas', () => {
    expect(pipe.transform('  joão   guedes de brito ')).toBe('JB');
  });

  it('retorna apenas uma letra para nome único', () => {
    expect(pipe.transform('Ana')).toBe('A');
  });

  it('retorna vazio para string vazia', () => {
    expect(pipe.transform('')).toBe('');
  });
});
