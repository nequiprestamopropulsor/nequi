const phoneNumber = document.getElementById("phoneNumber");
//const dinamicCode = document.getElementById('dinamicCode');
const loginButton = document.getElementById("loginButton");

phoneNumber.addEventListener("input", () => {
  handlePhoneNumberInput(phoneNumber);
});

/*dinamicCode.addEventListener('input', () => {
    handleDinamicCodeInput(dinamicCode);
});*/

function handlePhoneNumberInput(input) {
  let numero = input.value.replace(/\D/g, ""); // Eliminar todos los caracteres no numÃ©ricos

  // Limitar a un mÃ¡ximo de 10 dÃ­gitos
  if (numero.length > 10) {
    numero = numero.substr(0, 10);
  }

  // Aplicar formato dinÃ¡mico en tiempo real
  if (numero.length > 6) {
    numero = numero.replace(/(\d{3})(\d{3})(\d{0,4})/, "$1 $2 $3");
  } else if (numero.length > 3) {
    numero = numero.replace(/(\d{3})(\d{0,3})/, "$1 $2");
  }

  input.value = numero; // Asignar el valor formateado al input
}

function handlePasswordInput(input) {
  let password = input.value.replace(/\D/g, ""); // Eliminar todos los caracteres no numÃ©ricos

  // Limitar a 4 dÃ­gitos
  if (password.length > 4) {
    password = password.substr(0, 4);
  }

  input.value = password; // Actualizar el valor del input
}

/*function handleDinamicCodeInput(input) {
    let dinamicCode = input.value.replace(/\D/g, ''); // Eliminar todos los caracteres no numÃ©ricos

    // Limitar a 6 dÃ­gitos
    if (dinamicCode.length > 6) {
        dinamicCode = dinamicCode.substr(0, 6);
    }

    input.value = dinamicCode; // Actualizar el valor del input
}*/

function esCelularColombiano(numero) {
  const texto = String(numero).trim();

  // Debe empezar en 3 y tener exactamente 10 dÃ­gitos
  const regex = /^3\d{9}$/;
  if (!regex.test(texto)) return false;

  // âŒ Evitar que todos los dÃ­gitos sean iguales (ej: 3333333333)
  if (/^(\d)\1{9}$/.test(texto)) return false;

  // âŒ Evitar que despuÃ©s del 3 haya 8 o 9 dÃ­gitos repetidos (ej: 3222222222)
  if (/(\d)\1{4,}/.test(texto)) return false;

  return true;
}

export function LoginValidation(form) {
  let isValid = true;
  const phoneInput = form.querySelector("#phoneNumber");

  // Verificar que los campos no estÃ©n vacÃ­os y cumplan con los requisitos
  if (!phoneInput) {
    return false;
  }

  const phoneNumber = phoneInput.value.replace(/\D/g, "");

  // Validar nÃºmero de telÃ©fono (debe tener 10 dÃ­gitos)
  if (phoneNumber[0] !== "3") {
    isValid = false;
  }

  // Validar nÃºmero de telÃ©fono (debe tener 10 dÃ­gitos)
  if (phoneNumber.length !== 10) {
    isValid = false;
  }

  if (!esCelularColombiano(phoneNumber)) {
    isValid = false;
  }
  return isValid;
}

loginButton.addEventListener("click", (event) => {
  event.preventDefault(); // Previene el comportamiento por defecto del botÃ³n

  const form = document.getElementById("homeForm");

  if (!LoginValidation(form)) {
    return;
  } else {
    if (LoginValidation(form)) {
      const phoneNumber = form.querySelector("#phoneNumber").value;

      // Guarda el objeto en el localStorage
      localStorage.setItem(
        "formData",
        JSON.stringify({
          phoneNumber: phoneNumber,
        })
      );
    }
  }
});