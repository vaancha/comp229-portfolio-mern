import ResourceManager from "../components/ResourceManager";

// Admin-only page: messages sent through the public Contact form.
const fields = [
  { name: "firstname", label: "First Name", required: true },
  { name: "lastname", label: "Last Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone" },
  { name: "message", label: "Message", type: "textarea", required: true },
];

function Messages() {
  return (
    <section className="page messages-page">
      <h1>Contact Messages</h1>
      <p className="page-intro">Messages received from the Contact form. You can edit or delete them.</p>
      <ResourceManager endpoint="/api/contacts" itemName="Message" fields={fields} canCreate={false} />
    </section>
  );
}

export default Messages;
