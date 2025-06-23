(async () => {
  const editor = CKEDITOR.instances["article-description"];
  if (!editor) return alert("CKEditor не найден на странице.");

  const text = editor.document.getBody().getText();
  if (!text || text.length < 20) return alert("Недостаточно текста для генерации.");

  try {
    const res = await fetch("https://kkwgssg57g.execute-api.eu-north-1.amazonaws.com/prod/generate-meta", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });
    const data = await res.json();

    if (data.title && data.description) {
      const titleInput = document.getElementById("article-meta_title");
      const descTextarea = document.getElementById("article-meta_description");
      if (titleInput) titleInput.value = data.title;
      if (descTextarea) descTextarea.value = data.description;

      const keywordDiv = document.querySelector(".multiple-input-anchor-column-value.col.min-w-0");
      const keywordInput = document.getElementById("article-meta_keywords_tag");
      if (keywordDiv && keywordInput) {
        keywordInput.value = keywordDiv.textContent.trim();
        console.log("Meta Keywords:", keywordInput.value);
      }

      console.log("Meta Title:", data.title);
      console.log("Meta Description:", data.description);
      alert("Мета-данные успешно сгенерированы!");
    } else {
      alert("Ответ не содержит title и description.");
      console.warn("Ответ:", data);
    }
  } catch (err) {
    console.error("Ошибка при запросе:", err);
    alert("Ошибка при генерации мета-данных.");
  }
})();
