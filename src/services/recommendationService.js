export const getRecommendations = (data) => {
  let tips = [];

  if (data.electricity > 100)
    tips.push("Use energy-efficient appliances");

  if (data.transport > 50)
    tips.push("Use public transport or carpool");

  if (data.waste > 10)
    tips.push("Practice waste segregation and recycling");

  return tips;
};
