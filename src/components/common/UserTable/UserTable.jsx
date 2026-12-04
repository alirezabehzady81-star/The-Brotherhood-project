import React, { useState } from 'react'
import PageNumber from '../PageNumber/PageNumber'

import showBtn from './../../../assets/pictures/common/Show.svg'
import showGreenBtn from './../../../assets/pictures/common/Show(Green).svg'
import walletBtn from './../../../assets/pictures/common/wallet.svg'
import trashBtn from './../../../assets/pictures/common/Trash.svg'

const itemsPerPage = 8

const tableContainerStyle = "flex flex-col w-full min-w-0 min-h-[500px] sm:min-h-[600px] lg:min-h-[700px]"
const headerStyle = "grid items-center text-[10px] sm:text-[12px] lg:text-[15px] text-[rgba(0,59,57,1)] border-b border-[rgba(0,120,117,1)] pb-3"
const rowStyle = "grid items-center min-h-[45px] sm:min-h-[48px] rounded-[5px] px-0.5 sm:px-2 shadow-[0px_1px_2px_rgba(0,0,0,0.15)] text-[9px] sm:text-[11px] lg:text-[13px] text-[rgba(85,85,85,1)]"
const cellStyle = "flex items-center justify-center min-w-0 text-center break-words overflow-hidden"
const iconStyle = "w-[13px] h-[13px] sm:w-[16px] sm:h-[16px] lg:w-[20px] lg:h-[20px] object-contain mx-auto"
const paginationWrapperStyle = "flex justify-center mt-auto pt-8 pb-6 sm:pb-10 lg:pb-0"

const actionIcons = {
  show: showBtn,
  showGreen: showGreenBtn,
  wallet: walletBtn,
}

const UserTable = ({ columns, data = [], gridColumns, actionType = 'show' }) => {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(data.length / itemsPerPage))
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentData = data.slice(startIndex, startIndex + itemsPerPage)

  const actionIcon = actionIcons[actionType] || showBtn

  const getRowStyle = (index) => {
    const background = index % 2 === 0 ? 'bg-[rgba(246,255,255,1)]' : 'bg-[rgba(247,247,247,1)]'
    return `${rowStyle} ${background} ${gridColumns}`
  }

  return (
    <div className={tableContainerStyle}>
      <div className="w-full min-w-0">
        <div className={`${headerStyle} ${gridColumns}`}>
          {columns.map((column, index) => (
            <div key={index} className={cellStyle}>
              {column}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:gap-[13px] mt-3">
          {currentData.map((item, index) => (
            <div key={item.id ?? index} className={getRowStyle(index)}>
              {item.values.map((value, valueIndex) => (
                <div key={valueIndex} className={cellStyle}>
                  {value}
                </div>
              ))}

              <div className={cellStyle}>
                <img src={actionIcon} alt="عملیات" className={iconStyle} />
              </div>

              <div className={cellStyle}>
                <img src={trashBtn} alt="حذف" className={iconStyle} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={paginationWrapperStyle}>
        <PageNumber totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage} />
      </div>
    </div>
  )
}

export default UserTable
