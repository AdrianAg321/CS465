import { JwtInterceptor } from './jwt-interceptor';
import { AuthenticationService } from '../services/authentication';

describe('JwtInterceptor', () => {
  it('should create an instance', () => {
    const fakeAuthService = {} as AuthenticationService;
    const interceptor = new JwtInterceptor(fakeAuthService);
    expect(interceptor).toBeTruthy();
  });
});
