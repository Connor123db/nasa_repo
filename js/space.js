document.addEventListener("DOMContentLoaded", () => {
  const inputBuscar = document.getElementById("inputBuscar");
  const btnBuscar = document.getElementById("btnBuscar");
  const contenedor = document.getElementById("contenedor");

  btnBuscar.addEventListener("click", async () => {
    const query = inputBuscar.value.trim();
    if (!query) return;

    const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      const items = data.collection.items;

      contenedor.innerHTML = ""; // Limpiar resultados anteriores

      if (items.length === 0) {
        contenedor.innerHTML = "<p class='text-center'>No se encontraron resultados.</p>";
        return;
      }

      items.forEach(item => {
        const { title, description, date_created } = item.data[0];
        const imageUrl = item.links?.[0]?.href;

        if (!imageUrl) return;

        const tarjeta = document.createElement("div");
        tarjeta.className = "card mb-4 shadow-sm";

        tarjeta.innerHTML = `
          <img src="${imageUrl}" class="card-img-top" alt="${title}">
          <div class="card-body">
            <h5 class="card-title">${title}</h5>
            <p class="card-text">${description || "Sin descripción disponible."}</p>
            <p class="card-text"><small class="text-muted">Fecha: ${new Date(date_created).toLocaleDateString()}</small></p>
          </div>
        `;

        contenedor.appendChild(tarjeta);
      });
    } catch (error) {
      console.error("Error al consumir la API de NASA:", error);
      contenedor.innerHTML = "<p class='text-center text-danger'>Ocurrió un error al buscar. Intenta nuevamente.</p>";
    }
  });
});