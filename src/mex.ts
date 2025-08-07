import { OverdriveGrid } from "./overdriveGrid";
export class Mex {
    mex_id: number;
    base_extraction: number;
    energy_drain: number = 0;
    overdrive_production: number = 0;
    grid: OverdriveGrid;
    constructor(base_extraction: number, mex_id: number, grid: OverdriveGrid = new OverdriveGrid(0, new Map())) {
        this.base_extraction = base_extraction;
        this.mex_id = mex_id;
        this.grid = grid;
        this.grid.mexs.set(mex_id, this);
    }


    set_overdrive(energy: number) {
        this.energy_drain = energy;
        const overdrive_conversion = Math.sqrt( energy ) / 4;
        this.overdrive_production = this.base_extraction * overdrive_conversion
    }
}