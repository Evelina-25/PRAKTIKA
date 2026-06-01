import Bed from "./Bed.js";

class BedService {

    async getAll() {
        return await Bed.find();
    }

    async filter(filter) {

        const query = {};

        if (filter.department) {
            query.department = filter.department;
        }

        if (filter.status) {
            query.status = filter.status;
        }

        return await Bed.find(query);
    }
    async create(bed) {
    return await Bed.create(bed);
}
}

export default new BedService();