import * as Code from '@hapi/code';
import * as Lab from '@hapi/lab';

import * as Nes from '../lib/index.js';


const lab = Lab.script();
export { lab };
const { describe, it } = lab;
const expect = Code.expect;


describe('import()', () => {

    it('exposes all methods and classes as named imports', () => {

        expect(Nes.plugin).to.exist();
        expect(Nes.Client).to.be.a.function();
    });
});
