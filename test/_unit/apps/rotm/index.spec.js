'use strict';

const proxyquire = require('proxyquire').noCallThru().noPreserveCache();
const reCaptcha = require('../../../../apps/rotm/behaviours/recaptcha');
const referralEmailer = sinon.stub();
const referralEmailFactory = sinon.stub().returns(referralEmailer);

const app = proxyquire('../../../../apps/rotm', {
  './behaviours/caseworker-email': referralEmailFactory
});

describe('apps/rotm config', () => {
  it('should not export reCaptcha as a global wizard behaviour', () => {
    expect(app.behaviours).to.equal(undefined);
  });

  it('should apply reCaptcha only to the intended steps', () => {
    const intendedSteps = ['/can-we-contact', '/check-your-report'];

    intendedSteps.forEach(step => {
      expect(app.steps[step].behaviours).to.include(reCaptcha);
    });

    const otherSteps = Object.keys(app.steps).filter(
      step => !intendedSteps.includes(step)
    );

    otherSteps.forEach(step => {
      expect(app.steps[step].behaviours || []).to.not.include(reCaptcha);
    });
  });

  it('should apply only the referrals email behaviour to the confirmation step', () => {
    expect(app.steps['/check-your-report'].behaviours).to.include(referralEmailer);
    expect(referralEmailFactory).to.have.been.calledOnce;
  });
});
