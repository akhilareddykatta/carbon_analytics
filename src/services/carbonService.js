export const calculateCarbon = (data) => {
  const electricity = data.electricity * 0.82;
  const transport = data.transport * 0.21;
  const gas = data.gas * 2.3;
  const waste = data.waste * 1.5;

  return electricity + transport + gas + waste;
};
