document.addEventListener("DOMContentLoaded", () => {
    Students.forEach(stunet => {
        let col3 = document.createElement("div")
        col3.classList.add("col-3")
        col3.innerHTML = `
        <div class="card" style="width: 18rem;">
         <img src="${stunet.rasm}" class="card-img-top" alt="...">
            <div class="card-body">
            <h5 class="card-title">${stunet.fio}</h5>
        <p class="card-text">${stunet.kurs}</p>
  </div>
</div>`

document.querySelector(".row").append(col3)

    })
})