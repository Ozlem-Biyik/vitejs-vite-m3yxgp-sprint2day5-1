const { arabaStogu } = require('./arabaStogu.js');

const convertCurrency = (carFeatures, dollarRate) => {
  return carFeatures.map((car) => {
    return {
      name: car.name,
      year: car.year,
      selling_price: car['selling_price'] * dollarRate,
      km_driven: car.km_driven,
      fuel: car.fuel,
      seller_type: car.seller_type,
      transmission: car.transmission,
      owner: car.owner,
    };
  });
};

/* Bu satırdan sonraki satırları silmeyin! */
module.exports = convertCurrency;
