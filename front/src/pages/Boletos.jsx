export default function Boletos() {
  const boletos = [
    { id: 1, data: "10/03/2026", valor: "R$120,00", status: "pendente" },
    { id: 2, data: "10/02/2026", valor: "R$120,00", status: "pago" },
  ];

  return (
    <>
      <div className="page-header">
        <h2>Meus Boletos</h2>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Vencimento</th>
              <th>Valor</th>
              <th>Status</th>
              <th>Ação</th>
            </tr>
          </thead>

          <tbody>
            {boletos.map((boleto) => (
              <tr key={boleto.id}>
                <td>{boleto.data}</td>
                <td>{boleto.valor}</td>

                <td>
                  <span className={`status ${boleto.status}`}>
                    {boleto.status}
                  </span>
                </td>

                <td>
                  <button className="primary-btn">
                    Visualizar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}