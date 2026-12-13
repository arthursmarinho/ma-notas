var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Put, Query } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { GetShelfItemQueryDto } from './dto/get-shelf-item-query.dto.js';
import { ListShelfQueryDto } from './dto/list-shelf-query.dto.js';
import { UpsertShelfDto } from './dto/upsert-shelf.dto.js';
import { ShelfService } from './shelf.service.js';
let ShelfController = class ShelfController {
    shelfService;
    constructor(shelfService) {
        this.shelfService = shelfService;
    }
    upsert(user, dto) {
        return this.shelfService.upsertStatus(user.sub, dto);
    }
    getItem(user, query) {
        return this.shelfService.getForMedia(user.sub, query);
    }
    list(user, query) {
        return this.shelfService.listForUser(user.sub, query);
    }
};
__decorate([
    Put(),
    __param(0, CurrentUser()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UpsertShelfDto]),
    __metadata("design:returntype", void 0)
], ShelfController.prototype, "upsert", null);
__decorate([
    Get('item'),
    __param(0, CurrentUser()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, GetShelfItemQueryDto]),
    __metadata("design:returntype", void 0)
], ShelfController.prototype, "getItem", null);
__decorate([
    Get(),
    __param(0, CurrentUser()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ListShelfQueryDto]),
    __metadata("design:returntype", void 0)
], ShelfController.prototype, "list", null);
ShelfController = __decorate([
    Controller('shelf'),
    __metadata("design:paramtypes", [ShelfService])
], ShelfController);
export { ShelfController };
//# sourceMappingURL=shelf.controller.js.map