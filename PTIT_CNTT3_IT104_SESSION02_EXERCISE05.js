const phoneBooks = [];

const addContact = (name, phone, email = "") => {
  phoneBooks.push({ name, phone, email });
};

const displayContact = () => {
  if (phoneBooks.length === 0) {
    console.log("Danh bạ trống.");
    return;
  }

  phoneBooks.forEach(({ name, phone, email }, index) => {
    console.log(
      `${index + 1}. Tên: ${name} | Số điện thoại: ${phone} | Email: ${email || "[không có]" }`
    );
  });
};

addContact("Nguyễn An", "0123456789", "an@example.com");
addContact("Lê Nam", "0987654321"); 
displayContact();
