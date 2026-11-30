
import { FormaPagamentoPipe } from './forma-pagamento-pipe';

describe('FormaPagamentoPipe', () => {
  const pipe = new FormaPagamentoPipe();

  it('formata formas de pagamento válidas', () => {
    expect(pipe.transform('pix')).toBe('Pix');
    expect(pipe.transform('cartao')).toBe('Cartão de crédito');
    expect(pipe.transform('boleto')).toBe('Boleto');
    expect(pipe.transform('dinheiro')).toBe('Dinheiro');
  });

  it('retorna Não informado para vazio ou null', () => {
    expect(pipe.transform('')).toBe('Não informado');
    expect(pipe.transform(null)).toBe('Não informado');
  });
});
