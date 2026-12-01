/**
 * Shop self-registration ka "backend".
 *
 * ABHI YE DEMO HAI: koi OTP email nahi jata, koi paisa nahi katta, aur koi data save ya bheja nahi jata.
 * Asli system jodne ke liye neeche ke teen functions ko apne server se badlein, phir DEMO = false karein.
 *
 * Server par zaroori:
 *  - OTP server par banaayein aur wahin check karein (browser mein kabhi nahi).
 *  - Amount server par tay karein; browser se aaya amount na maanein.
 *  - Razorpay order server par banaayein aur payment signature server par verify karein.
 *  - Shop tabhi banayein jab payment verify ho jaaye.
 */
export const DEMO = true;
export const DEMO_OTP = '123456';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function sendOtp(/* email */) {
  await wait(400);
}

export async function verifyOtp(email, otp) {
  await wait(300);
  return otp === DEMO_OTP;
}

/** Payment lekar shop banata hai. Return: { shopId, paymentId } */
export async function payAndCreateShop(/* form, method */) {
  await wait(1600);
  return { shopId: 'DEMO-SHOP', paymentId: 'DEMO-PAYMENT' };
}
