const items = [
  { name: "化粧水", price: 4500, category:"スキンケア" },
  { name: "美容液", price: 3300, category:"スキンケア" },
  { name: "日焼け止め", price: 1500, category:"UVケア" },
  { name: "導入実溶液", price: 8800, category:"スキンケア" },
  { name: "乳液", price: 6600,category:"スキンケア" },
  { name: "クレンジング", price: 2380,category:"洗顔ケア" },
  
];

const list = document.getElementById("list");
const search = document.getElementById("search");
const sort = document.getElementById("sort");
const category = document.getElementById("category");

// itemsに書いた順番を順位にする
items.forEach((item, index) => {
  item.rank = index + 1;
});

function render(data) {
  list.innerHTML = "";
  data.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.rank}位 ${item.name}：${item.price}円`;
    list.appendChild(li);
  });
}

// 検索と並べ替えをまとめて反映する
function update() {
  // 1. 絞り込む
  const result = items.filter((item) =>
    item.name.includes(search.value) &&
    (category.value === "all" || item.category === category.value)
  );

  // 2. 並べ替える
  if (sort.value === "low") result.sort((a, b) => a.price - b.price);
  if (sort.value === "high") result.sort((a, b) => b.price - a.price);

  // 3. 画面に表示する
  render(result);
}

search.addEventListener("input", update);
sort.addEventListener("change", update);
category.addEventListener("change", update);

update(); // 最初の表示