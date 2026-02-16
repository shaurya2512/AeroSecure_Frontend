import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // 1. Remove the check for 'token' in localStorage
  // अब हम टोकन को localStorage में चेक नहीं करेंगे क्योंकि वह वहां नहीं है

  // 2. Simply add 'withCredentials: true' to every request
  // हर रिक्वेस्ट में 'withCredentials: true' जोड़ें ताकि ब्राउज़र कुकी भेज सके
  const clonedReq = req.clone({
    withCredentials: true,
  });

  return next(clonedReq);
};
