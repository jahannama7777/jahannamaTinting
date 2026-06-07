import Kavenegar from "kavenegar";

const api = Kavenegar.KavenegarApi({
  apikey: process.env.KAVENEGAR_API_KEY,
});

export const sendSMS = (receptor, message) => {
  return new Promise((resolve, reject) => {
    api.Send(
      {
        message,
        sender: "10008663", // شماره خط خدماتی
        receptor,
      },
      function (response, status) {
        if (status !== 200) {
          reject(status);
        } else {
          resolve(response);
        }
      }
    );
  });
};
