// Fictional display data for the six demo products. Replace with approved values
// and set demo to false for each verified product. Use strings for barcodes.
// Units: grams, centimeters, kcal and sodium in mg. Nutrients are per 100 g.
function specification({demo, weight, count, diameter, origin, casePacks, code, barcode,
  calories, fat, saturated, carbs, sugars, fiber, protein, sodium, image = ""}) {
  const number = n => n.toLocaleString("ar-EG", {maximumFractionDigits: 1})
  const grams = weight / count
  const rows = [
    ["الطاقة", calories, "سعرة"],
    ["الدهون", fat, "غ"],
    ["دهون مشبعة", saturated, "غ"],
    ["الكربوهيدرات", carbs, "غ"],
    ["السكريات", sugars, "غ"],
    ["الألياف", fiber, "غ"],
    ["البروتين", protein, "غ"],
    ["الصوديوم", sodium, "ملغ"]
  ]
  return {
    demo, origin, code, barcode, image,
    weight: number(weight) + " غ",
    count: number(count) + " أرغفة",
    loafWeight: number(grams) + " غ",
    diameter: number(diameter) + " سم",
    casePacks: number(casePacks) + " ربطة",
    nutritionBasis: "١٠٠ غ",
    nutrition: rows.map(([name, amount, unit]) => {
      const perLoaf = amount * grams / 100
      return [name, number(amount) + " " + unit,
        number(unit === "غ" ? perLoaf : Math.round(perLoaf)) + " " + unit]
    })
  }
}

window.LIAN_PRODUCTS = {
  "lebanon-blue": specification({
    demo: true, origin: "لبنان", code: "SL-BL-360", barcode: "2000000000015",
    weight: 360, count: 6, diameter: 26, casePacks: 12,
    calories: 270, fat: 1.8, saturated: 0.3, carbs: 54.5, sugars: 2.4, fiber: 2.6, protein: 9, sodium: 440
  }),
  "lebanon-green": specification({
    demo: true, origin: "لبنان", code: "SL-GR-300", barcode: "2000000000022",
    weight: 300, count: 6, diameter: 22, casePacks: 16,
    calories: 264, fat: 1.6, saturated: 0.3, carbs: 53.6, sugars: 2, fiber: 2.8, protein: 8.8, sodium: 410
  }),
  "sonbolat-lebnan": specification({
    demo: true, origin: "لبنان", code: "SL-RD-420", barcode: "2000000000039",
    weight: 420, count: 6, diameter: 30, casePacks: 10,
    calories: 273, fat: 1.9, saturated: 0.4, carbs: 55, sugars: 2.6, fiber: 2.5, protein: 9, sodium: 455
  }),
  "lebanon-whole": specification({
    demo: true, origin: "لبنان", code: "SL-WH-390", barcode: "2000000000046",
    weight: 390, count: 6, diameter: 26, casePacks: 12,
    calories: 249, fat: 2.4, saturated: 0.4, carbs: 46.5, sugars: 1.9, fiber: 7.2, protein: 10.4, sodium: 380
  }),
  "al-sonbola": specification({
    demo: true, origin: "لبنان", code: "SB-BL-300", barcode: "2000000000053",
    weight: 300, count: 5, diameter: 25, casePacks: 15,
    calories: 268, fat: 1.7, saturated: 0.3, carbs: 54, sugars: 2.2, fiber: 2.7, protein: 9.2, sodium: 430
  }),
  "al-sham": specification({
    demo: true, origin: "لبنان", code: "SH-RD-400", barcode: "2000000000060",
    weight: 400, count: 8, diameter: 23, casePacks: 12,
    calories: 266, fat: 1.8, saturated: 0.4, carbs: 53.5, sugars: 2.3, fiber: 2.5, protein: 9, sodium: 425
  })
}
