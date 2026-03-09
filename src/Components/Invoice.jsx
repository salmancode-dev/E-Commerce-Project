import jsPDF from "jspdf";

const Invoice = ({ order }) => {

  const downloadInvoice = () => {
    const doc = new jsPDF();

    doc.text("INVOICE", 20, 20);
    doc.text(`Order ID: ${order.id}`, 20, 30);
    doc.text(`Date: ${order.date}`, 20, 40);
    doc.text(`Status: ${order.status}`, 20, 50);

    let y = 70;
    doc.text("Items:", 20, 60);

    order.items.forEach((item, index) => {
      doc.text(
        `${index + 1}. ${item.title} x ${item.qty} = Rs ${
          item.price * item.qty
        }`,
        20,
        y
      );
      y += 10;
    });

    doc.text(`Total: Rs ${order.total}`, 20, y + 10);

    doc.save(`Invoice_Order_${order.id}.pdf`);
  };

  return (
    <button
      onClick={downloadInvoice}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      📄 Download Invoice
    </button>
  );
};

export default Invoice;
