const validador = new JustValidate("#cadastro-form");

validador
  .addField("#nome", [
    { rule: "required", errorMessage: "Este campo é obrigatório!" },
    {
      validator: (value) => value.trim().split(" ").length >= 2,
      errorMessage: "Por favor, insira seu nome completo!",
    },
  ])
  .addField("#cpf", [
    { rule: "required", errorMessage: "Este campo é obrigatório!" },
    {
      validator: (value) => {
        return !/(\d)\1{10}/.test(value.replace(/\D/g, ""));
      },
      errorMessage: "Os números do CPF estão repetidos",
    },
  ])
  .addField("#idade", [
    { rule: "required", errorMessage: "Este campo é obrigatório!" },
    {
      rule: "minNumber",
      value: 18,
      errorMessage: "Você deve ter mais de 18 anos para se cadastrar",
    },
  ])
  .addField("#senha", [
    { rule: "required", errorMessage: "Este campo é obrigatório!" },
    {
      rule: "strongPassword",
      errorMessage:
        "A senha precisa ter 8 digitos, incluindo letras maiúsculas, minúsculas, números e caracteres especiais!",
    },
  ]);
