import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statisctics-model";

const dataBase: PlayerModel[] = [
  {
      id: 1,
      name: "Messi",
      club: "Barcelona",
      
      },
{
       id: 2,
       name: "Ronaldo",
       club: "Real Madrid",
   
    }

];

export const findAllPlayer = async (): Promise<PlayerModel[]> => {
    return dataBase;
}

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
    return dataBase.find(player => player.id === id);
}

export function createPlayer(player: PlayerModel) {
  throw new Error("Function not implemented.");
}


export const insertPlayer = async (player: PlayerModel) => {
    dataBase.push(player)
}

export const deleteOnePlayer = async (id:number) => {
    const index = dataBase.findIndex(p => p.id === id);

    if(index !== -1) {
        dataBase.splice(index, 1);
    }
}

export const findAndModifyPlayer = async (id: number, statisctics: StatisticsModel): Promise<PlayerModel> => {
    //find player
    
    const playerIndex = dataBase.findIndex(player => player.id === id)
    if (playerIndex !== -1) {
        dataBase[playerIndex] = statisctics;
    }

    return dataBase[playerIndex];
}

