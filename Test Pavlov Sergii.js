// ======= ТЕСТ №1 =======
const text = `яблоки 5 штук
бананы 10 штук
помидоры 1 штука
огурцы 0 штук`;

// 1) Преобразуем строки в формат "название;количество"
const step1 = text.replace(/([а-яё]+)\s+(\d+)\s+штук?а?/gi, "$1;$2");
console.log("Шаг 1 — преобразование:");
console.log(step1);

// 2) Убираем товары, которых больше нуля
const step2 = step1.replace(/^.+;[1-9]\d*$/gm, "").replace(/;0/g, "");
console.log("Шаг 2 — оставшиеся товары:");
console.log(step2);

// ======= ТЕСТ №2 =======
const html = `<html>
<body>
<div class="main">
<div class="block delete">удалить этот блок <div>X</div></div><div class="block">оставить этот блок <div>V</div></div>

<div class="block delete">удалить этот блок</div>
<div class="block">оставить этот блок</div>

<div class="block delete">удалить <div>этот</div> блок </div><div class="block">оставить <div>этот</div> блок</div>
</div>
</body>
</html>`;

// Удаляем все блоки с "delete", оставляем остальные
const cleanedHTML = html.replace(
  /<div\s+class="block delete">[\s\S]*?<\/div>/g,
  ""
);
console.log("HTML после очистки:");
console.log(cleanedHTML);
