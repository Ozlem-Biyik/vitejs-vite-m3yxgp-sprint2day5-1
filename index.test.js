const { arabaStogu_xs } = require('./arabaStogu.js');

const convertCurrency = require('./index.js');
// const convertCurrency = require('./solution.js');

describe('Kur Çevirici Testleri', () => {
  const result = convertCurrency(arabaStogu_xs, 28.45);

  test('Fonksiyonun dönüş değeri array mi?', () => {
    expect(Array.isArray(result)).toBe(true);
  });

  test("Dönen Array'in elemanları bir obje mi?", () => {
    expect(typeof result[0]).toBe('object');
    expect(Array.isArray(result[0])).not.toBe(true); //Nesne olmalı, Array değil
  });

  test('Volvo Kurallarına dikkat edilmiş mi? .map() metodu kullanılmış mı?', () => {
    expect(
      convertCurrency.toString().replaceAll(' ', '').includes('.map(')
    ).toBe(true);
  });

  test('Volvo Kurallarına dikkat edilmiş mi? Metodlara gönderilen fonksiyonlar arrow function olarak yazılmış mı?', () => {
    expect(convertCurrency.toString().replaceAll(' ', '').includes('=>')).toBe(
      true
    );
  });

  test('Doğru sonucu dönüyor mu?', () => {
    expect(result).toEqual([
      {
        fuel: 'Benzin',
        km_driven: 70000,
        name: 'Maruti 800 AC',
        owner: 'İlk Sahibi',
        seller_type: 'Sahibinden',
        selling_price: 1707000,
        transmission: 'Manuel',
        year: 2007,
      },
      {
        fuel: 'Benzin',
        km_driven: 50000,
        name: 'Maruti Wagon R LXI Minor',
        owner: 'İlk Sahibi',
        seller_type: 'Sahibinden',
        selling_price: 3840750,
        transmission: 'Manuel',
        year: 2007,
      },
      {
        fuel: 'Dizel',
        km_driven: 100000,
        name: 'Hyundai Verna 1.6 SX',
        owner: 'İlk Sahibi',
        seller_type: 'Sahibinden',
        selling_price: 17070000,
        transmission: 'Manuel',
        year: 2012,
      },
    ]);
  });
});
