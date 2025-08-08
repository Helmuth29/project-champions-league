import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statisctics-model";
import * as PlayerRepository from "../repositories/players-repository";
import * as HttpResponse from "../utils/http-helper";



export const getPlayerService = async () => {
 const data = await PlayerRepository.findAllPlayer();
let response = null;
 
if (data) {
  response = await HttpResponse.ok(data)
 } else {
response = await HttpResponse.noContent()
 }
   
return response ;
}

export const getPlayerByIdService = async (id:number) => {
  //pedir pro repositorio de dados
  const data = await PlayerRepository.findPlayerById(id)
 let response = null;

  if (data) {
    response = await HttpResponse.ok(data)
  } else {
    response = await HttpResponse.noContent()
  }

  return response;
}

export const createPlayerService = async (player: PlayerModel) => {

    let response = null;
  if (Object.keys(player).length !== 0) {
    await PlayerRepository.insertPlayer(player)
    response = await HttpResponse.created1()
  } else {
       response = await HttpResponse.badRequest()
  }

  return response;
}  

export const deletePlayerService = async (id:number) => {
  let response = null;
  await PlayerRepository.deleteOnePlayer(id);

  response = await HttpResponse.ok({message: "Deleted"})

  return response;
}

export const updatePlayerService = async (id:number, statisctics: StatisticsModel) => {
   const data = await PlayerRepository.findAndModifyPlayer(id, statisctics);
     const response = await  HttpResponse.ok(data)
   return response;
}