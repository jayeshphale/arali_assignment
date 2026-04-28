const customers = [];
let nextId = 1;

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(String(email).toLowerCase());
};

exports.getCustomers = (req, res) => {
  res.status(200).json({ customers });
};

exports.createCustomer = (req, res, next) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
      const err = new Error('Name, email and phone are required');
      err.status = 400;
      throw err;
    }

    if (!validateEmail(email)) {
      const err = new Error('Please provide a valid email address');
      err.status = 400;
      throw err;
    }

    const customer = {
      id: String(nextId++),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
    };

    customers.push(customer);
    res.status(201).json({ customer });
  } catch (error) {
    next(error);
  }
};

exports.deleteCustomer = (req, res, next) => {
  try {
    const { id } = req.params;
    const index = customers.findIndex((customer) => customer.id === id);

    if (index === -1) {
      const err = new Error('Customer not found');
      err.status = 404;
      throw err;
    }

    customers.splice(index, 1);
    res.status(200).json({ message: 'Customer deleted successfully' });
  } catch (error) {
    next(error);
  }
};
