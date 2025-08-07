import { Mex } from "./mex";

export class OverdriveGrid {
    energy: number;
    mexs: Map<number, Mex>;
    constructor(energy: number, mexs: Map<number, Mex>) {
        this.energy = energy;
        this.mexs = mexs;
    }

    overdrive(){
        const mex_count = this.mexs.size; 4;
        const energy_per_mex = this.energy / mex_count;

        this.mexs.forEach((mex) => {
            mex.energy_drain = energy_per_mex;
        })
    }

     
}