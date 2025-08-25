$(document).ready(function () {
    $("#formulario").submit(function (e) {
        e.preventDefault();

        let nombre = $("#nombre").val();
        let cedula = $("#cedula").val();
        let correo = $("#correo").val();
        let direccion = $("#direccion").val();


        $("#tabla-body").append(`
      <tr>
        <td>${nombre}</td>
        <td>${cedula}</td>
        <td>${correo}</td>
        <td>${direccion}</td>
        <td>
          <button class="btn btn-danger btn-sm eliminar">
            <i class="bi bi-trash3-fill"></i> Eliminar
          </button>
        </td>
      </tr>
    `);


        $("#formulario")[0].reset();
    });


    $(document).on("click", ".eliminar", function () {
        $(this).closest("tr").remove();
    });
});