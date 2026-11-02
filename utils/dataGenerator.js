const unique = () => Date.now().toString().slice(-8);

exports.newUser = () => {
  const id = unique();
  return {
    username: `autouser${id}`,
    email: `auto_${id}@mailinator.com`,
    password: 'Test@1234',
  };
};

exports.adTitle = () => `AUTO Toyota Aqua ${unique()}`;